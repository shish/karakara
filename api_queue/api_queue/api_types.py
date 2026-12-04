import types
from pathlib import Path

import aiomqtt
import sanic

from .login_manager import LoginManager
from .queue_manager import QueueManager
from .settings_manager import SettingsManager
from .track_manager import TrackManager


class Ctx(types.SimpleNamespace):
    mqtt: aiomqtt.Client
    path_queue: Path
    session_id: str | None
    login_manager: LoginManager
    track_manager: TrackManager
    settings_manager: SettingsManager
    queue_manager: QueueManager


class Config(sanic.Config):
    PATH_TRACKS: str
    PATH_QUEUE: str
    BACKGROUND_TASK_TRACK_UPDATE_ENABLED: bool
    MQTT: str | None


class App(sanic.Sanic[Config, Ctx]):
    pass


type Request = sanic.Request[App, Ctx]
