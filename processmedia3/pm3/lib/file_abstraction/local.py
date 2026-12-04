import logging
from collections.abc import Generator
from datetime import datetime
from functools import cached_property
from io import BytesIO
from os import stat_result
from pathlib import Path
from typing import Self, override
import inotify.constants
from inotify.adapters import InotifyTree

from .abstract import AbstractFile, AbstractFolder

log = logging.getLogger()


class LocalFile(AbstractFile):
    def __init__(self, path: Path, root: Path):
        if not path.is_file():
            raise FileNotFoundError(path)
        self.path = path
        self.root = root or path.parent

    @property
    @override
    def absolute(self) -> str:
        return self.path.as_posix()

    @property
    @override
    def relative(self) -> str:
        return str(self.path.relative_to(self.root))

    @property
    @override
    def stem(self) -> str:
        return self.path.stem

    @property
    @override
    def suffix(self) -> str:
        return self.path.suffix

    @cached_property
    def stat(self) -> stat_result:
        return self.path.stat()

    @property
    @override
    def size(self) -> int:
        return self.stat.st_size

    @property
    @override
    def mtime(self) -> datetime:
        return datetime.fromtimestamp(self.stat.st_mtime)

    @cached_property
    @override
    def text(self) -> str:
        return self.path.read_text()

    @cached_property
    @override
    def head_tail(self) -> bytes:
        """
        >>> import tempfile
        >>> temp_dir = tempfile.TemporaryDirectory()
        >>> temp_path = Path(temp_dir.name)
        >>> file_path = temp_path.joinpath('test.bin')
        >>> file_path.write_bytes(b'A'*pow(2,16) + b'B'*pow(2,16))
        131072
        >>> file = LocalFile(path=file_path, root=temp_path)
        >>> file.hash
        'YNLr5Drsn7b9WgMy8JyL09fsUTSO12KFQen5gmyvurE_'
        >>> file.size
        131072
        >>> temp_dir.cleanup()
        """
        with self.path.open("rb") as f:
            if self.size < self.block_size * 2:
                return f.read()
            bytes_io = BytesIO()
            bytes_io.write(f.read(self.block_size))
            f.seek(self.size - self.block_size)
            bytes_io.write(f.read(self.block_size))
            return bytes_io.getvalue()


class LocalFolder(AbstractFolder):
    def __init__(self, root: Path):
        if not root.is_dir():
            raise NotADirectoryError(root)
        self.root = root

    @override
    @classmethod
    def from_str(cls, s: str) -> Self:
        if (path := Path(s)).is_dir():
            return cls(path)
        raise ValueError(f"not a local folder: {s}")

    @property
    @override
    def files(self) -> Generator[AbstractFile]:
        for path in self.root.glob("**/*"):
            # path.stat  # ? Investigate - this was part of `Source()` is this needed?
            if path.is_file():
                yield LocalFile(path, root=self.root)

    @override
    def watch(self, timeout: int | None) -> Generator[None, None, None]:
        # run once immediately
        yield

        # if no loop interval is set, just run once
        if timeout is None or timeout <= 0:
            return

        # if loop interval is set, watch for changes with a timeout
        watcher = InotifyTree(
            str(self.root),
            mask=inotify.constants.IN_CLOSE_WRITE | inotify.constants.IN_MOVED_TO,
        )

        while True:
            for event in watcher.event_gen(yield_nones=False, timeout_s=timeout):
                _, action, dir, file = event
                log.info(f"File event detected: {'|'.join(action)} {dir}/{file}")
                break
            else:
                log.debug("Timeout reached, re-scanning...")
            yield
