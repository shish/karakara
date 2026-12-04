import logging
import re
from abc import abstractmethod
from base64 import b64encode
from collections.abc import Generator
from datetime import datetime
from functools import cached_property

# Hash -------------------------------------------------------------------------
# from zlib import adler32
from hashlib import sha256

log = logging.getLogger()


def hash_bytes(data: bytes) -> bytes:
    # return adler32(data).to_bytes(4)
    return sha256(data).digest()


# Abstract ---------------------------------------------------------------------


class AbstractFile:
    block_size: int = pow(2, 13)  # first and last 8k of the file

    @property
    @abstractmethod
    def absolute(self) -> str: ...

    @property
    @abstractmethod
    def relative(self) -> str: ...

    @property
    @abstractmethod
    def stem(self) -> str: ...

    @property
    @abstractmethod
    def suffix(self) -> str: ...

    @property
    @abstractmethod
    def size(self) -> int: ...

    @property
    @abstractmethod
    def mtime(self) -> datetime: ...

    @cached_property
    @abstractmethod
    def text(self) -> str: ...

    @cached_property
    @abstractmethod
    def head_tail(self) -> bytes:
        """
        Get the head self.block_size and tail self.block_size
        if less then self.block_size total, just return the whole head
        """
        ...

    @cached_property
    def hash(self) -> str:
        hash = hash_bytes(self.head_tail + self.size.to_bytes(4))
        return re.sub("[+/=]", "_", b64encode(hash).decode("utf8"))


class AbstractFolder:
    @classmethod
    def from_str(cls, s: str) -> AbstractFolder:
        try:
            from .http import HttpFolder

            return HttpFolder.from_str(s)
        except Exception:
            pass
        try:
            from .local import LocalFolder

            return LocalFolder.from_str(s)
        except Exception:
            pass
        raise ValueError(f"unable to identify folder type from {s}")

    @property
    @abstractmethod
    def files(self) -> Generator[AbstractFile]: ...

    @abstractmethod
    def watch(self, timeout: int | None) -> Generator[None, None, None]: ...


class AbstractFileException(Exception):
    pass
