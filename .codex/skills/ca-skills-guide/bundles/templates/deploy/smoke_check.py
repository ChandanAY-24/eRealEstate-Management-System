#!/usr/bin/env python3
"""Zero-dependency Stage-D post-deploy healthcheck & smoke verifier.

Usage:
    python smoke_check.py --url http://127.0.0.1:3000/health
"""
from __future__ import annotations

import argparse
import sys
import urllib.error
import urllib.request


def check_health(url: str, timeout: float = 5.0) -> int:
    req = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            status = resp.getcode()
            if 200 <= status < 300:
                print(f"smoke_check: OK ({status}) -> {url}")
                return 0
            print(f"smoke_check: FAIL (HTTP {status}) -> {url}", file=sys.stderr)
            return 1
    except urllib.error.URLError as exc:
        print(f"smoke_check: FAIL ({exc.reason}) -> {url}", file=sys.stderr)
        return 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Stage-D post-deploy HTTP healthcheck.")
    parser.add_argument("--url", default="http://127.0.0.1:3000/health", help="Health endpoint URL")
    parser.add_argument("--timeout", type=float, default=5.0, help="Request timeout in seconds")
    args = parser.parse_args(argv)
    return check_health(args.url, timeout=args.timeout)


if __name__ == "__main__":
    raise SystemExit(main())
