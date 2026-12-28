"""Model profile: architecture, parameters, declared data and method, published checkpoints."""
from __future__ import annotations

import asyncio

from fastapi import APIRouter, Depends, HTTPException

from forge.analysis import profile as pf
from forge.api.routes_hub import _repo
from forge.api.state import AppState, get_state
from forge.registry.registry import RegistryError

router = APIRouter(prefix="/api/profile", tags=["profile"])


@router.get("/families")
def families():
    return {"families": [{"id": k, **{x: y for x, y in f.items() if x != "match"}} for k, f in pf.FAMILIES.items()]}


@router.get("/local/{model_id}")
async def local(model_id: str, st: AppState = Depends(get_state)):
    try:
        m = st.registry.get(model_id)
    except RegistryError as e:
        raise HTTPException(404, str(e))
    return await asyncio.to_thread(pf.profile_local, m)


@router.get("/hub")
async def hub(repo: str, revision: str | None = None):
    from forge.providers import hf_hub
    try:
        info = await asyncio.wait_for(asyncio.to_thread(hf_hub.inspect, _repo(repo), revision=revision), 30)
    except asyncio.TimeoutError:
        raise HTTPException(504, "The Hugging Face Hub did not answer within 30 s from this machine (offline, firewall or proxy). Local models still work.")
    except hf_hub.HubError as e:
        raise HTTPException(422, str(e))
    except Exception as e:  # offline, proxy, rate limit — reported, not hidden
        raise HTTPException(502, f"Hugging Face Hub unreachable from this machine: {type(e).__name__}: {str(e)[:160]}")
    return pf.profile_hub(info)


@router.get("/checkpoints")
async def checkpoints(repo: str):
    try:
        return await asyncio.wait_for(asyncio.to_thread(pf.checkpoints, _repo(repo)), 30)
    except asyncio.TimeoutError:
        raise HTTPException(504, "The Hugging Face Hub did not answer within 30 s from this machine (offline, firewall or proxy).")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(502, f"Could not list the repository's checkpoints (Hub unreachable or repo private): {type(e).__name__}: {str(e)[:160]}")
