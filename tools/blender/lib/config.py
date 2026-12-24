"""Loads the config files: one per race, one per unit type, and the game settings."""

import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _load(path: Path) -> dict:
    if not path.is_file():
        raise SystemExit(f"Config file not found: {path}")
    with path.open("rb") as handle:
        return tomllib.load(handle)


def load_race(name: str) -> dict:
    return _load(ROOT / "races" / f"{name}.toml")


def _merged(base: dict, changes: dict) -> dict:
    """`base` with `changes` laid over it, table by table."""
    out = dict(base)
    for key, value in changes.items():
        both = isinstance(value, dict) and isinstance(out.get(key), dict)
        out[key] = _merged(out[key], value) if both else value
    return out


def load_unit(name: str, race: str | None = None) -> dict:
    """A unit type's config, as it is for a race.

    What differs for a race stands under `[race.<name>]` in the unit's file,
    such as the name of the unit in the game and its speed there.
    """
    unit = _load(ROOT / "units" / f"{name}.toml")
    changes = unit.pop("race", {}).get(race, {})
    return _merged(unit, changes)


def load_game() -> dict:
    """Settings shared by every figure: sprite scale, camera angle, team colours."""
    return _load(ROOT / "game.toml")


def load_figures() -> list[dict]:
    """The figures the game uses, as pairs of race and unit names."""
    return _load(ROOT / "figures.toml")["figure"]
