window.BENCHMARK_DATA = {
  "lastUpdate": 1798422882065,
  "repoUrl": "https://github.com/jvllmr/flay",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "name": "jvllmr",
            "username": "jvllmr"
          },
          "committer": {
            "name": "jvllmr",
            "username": "jvllmr"
          },
          "id": "23047da2883fdd0a77edb0098c6dceada09e4a91",
          "message": "ci(benchmark): benchmark bundling, publish results to Pages",
          "timestamp": "2026-11-02T05:50:25Z",
          "url": "https://github.com/jvllmr/flay/pull/368/commits/23047da2883fdd0a77edb0098c6dceada09e4a91"
        },
        "date": 1793994505410,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 0.8274223436734505,
            "unit": "iter/sec",
            "range": "stddev: 0.023228945743220198",
            "extra": "mean: 1.2085726324000006 sec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.05890024775293794,
            "unit": "iter/sec",
            "range": "stddev: 0.08623389843803594",
            "extra": "mean: 16.97785727819999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "jvllmr",
            "username": "jvllmr"
          },
          "committer": {
            "name": "jvllmr",
            "username": "jvllmr"
          },
          "id": "03b466f375572871c5a37d972278cec818b6ea7c",
          "message": "ci(benchmark): benchmark bundling, publish results to Pages",
          "timestamp": "2026-11-02T05:50:25Z",
          "url": "https://github.com/jvllmr/flay/pull/368/commits/03b466f375572871c5a37d972278cec818b6ea7c"
        },
        "date": 1793994591846,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 1.6069756457598945,
            "unit": "iter/sec",
            "range": "stddev: 0.017496751586691554",
            "extra": "mean: 622.2869665999993 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.09753691809750518,
            "unit": "iter/sec",
            "range": "stddev: 0.156083262551261",
            "extra": "mean: 10.252528165800005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d1c1a66b72faab7e4956387070baf51c45a0264",
          "message": "ci(benchmark): benchmark bundling, publish results to Pages (#368)\n\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-11-06T19:53:24Z",
          "tree_id": "ec82c6b4f781ddb8f0a094f35bb44450bc141434",
          "url": "https://github.com/jvllmr/flay/commit/6d1c1a66b72faab7e4956387070baf51c45a0264"
        },
        "date": 1793995002246,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 0.7934637282795272,
            "unit": "iter/sec",
            "range": "stddev: 0.010678623043949701",
            "extra": "mean: 1.2602970549999895 sec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.05527344047302882,
            "unit": "iter/sec",
            "range": "stddev: 0.3215057984620612",
            "extra": "mean: 18.0918718184 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "jvllmr",
            "username": "jvllmr"
          },
          "committer": {
            "name": "jvllmr",
            "username": "jvllmr"
          },
          "id": "37c68a828a3c7f1efd9c9727148a5d05020212f8",
          "message": "perf: cache module traversals, keep file data off the python boundary",
          "timestamp": "2026-11-06T19:53:29Z",
          "url": "https://github.com/jvllmr/flay/pull/373/commits/37c68a828a3c7f1efd9c9727148a5d05020212f8"
        },
        "date": 1794006034846,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.809216821848001,
            "unit": "iter/sec",
            "range": "stddev: 0.0018350016978363444",
            "extra": "mean: 172.1402438000041 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.7721761654805451,
            "unit": "iter/sec",
            "range": "stddev: 0.04340209413172951",
            "extra": "mean: 1.2950412674000034 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aac67205bc9c0d4fa52e2c8b3f9a88723292d28d",
          "message": "perf: cache module traversals, keep file data off the python boundary (#373)\n\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-11-06T23:28:48Z",
          "tree_id": "1f2f873f5601999c5cea9584cc26c559c54dd74e",
          "url": "https://github.com/jvllmr/flay/commit/aac67205bc9c0d4fa52e2c8b3f9a88723292d28d"
        },
        "date": 1794007809239,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.297707805163391,
            "unit": "iter/sec",
            "range": "stddev: 0.001929189763327271",
            "extra": "mean: 188.7608823999983 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.767768849932967,
            "unit": "iter/sec",
            "range": "stddev: 0.004435580538464765",
            "extra": "mean: 1.3024753479999986 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e5cf5705a62d9af999b6598a96b1088e3dfdbab5",
          "message": "test(integration): cover bundling flay, clonf and pydantic end to end (#374)\n\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-11-07T00:20:42Z",
          "tree_id": "8df3807cc14052ac5b3fcdfaa965d55d95262fca",
          "url": "https://github.com/jvllmr/flay/commit/e5cf5705a62d9af999b6598a96b1088e3dfdbab5"
        },
        "date": 1794010953754,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.106779595130869,
            "unit": "iter/sec",
            "range": "stddev: 0.0022863301591297775",
            "extra": "mean: 195.81812399999876 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.6707406028016434,
            "unit": "iter/sec",
            "range": "stddev: 0.028696202806974918",
            "extra": "mean: 1.4908893182000014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jan@vllmr.dev",
            "name": "Jan Vollmer",
            "username": "jvllmr"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ace741c202a12cd44b1c583fc988543375396978",
          "message": "feat(treeshake): fold constant if/elif/else chains (#375)\n\nCo-authored-by: Mistral Vibe <vibe@mistral.ai>",
          "timestamp": "2026-11-07T19:24:50Z",
          "tree_id": "43d412881f55467f1a4eba2986ad021bcb06c054",
          "url": "https://github.com/jvllmr/flay/commit/ace741c202a12cd44b1c583fc988543375396978"
        },
        "date": 1794079591557,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.609580809994842,
            "unit": "iter/sec",
            "range": "stddev: 0.0028797184920077443",
            "extra": "mean: 151.29552519999834 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.7168672025459208,
            "unit": "iter/sec",
            "range": "stddev: 0.4973020363921582",
            "extra": "mean: 1.3949585033999967 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6edc99fcd90cd2d6367a74e1daf4389963c400f9",
          "message": "chore(deps): update all non-major dependencies (#376)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T02:46:18Z",
          "tree_id": "18061e9affb03df77ba3798089e8e4c65a271cce",
          "url": "https://github.com/jvllmr/flay/commit/6edc99fcd90cd2d6367a74e1daf4389963c400f9"
        },
        "date": 1794192500726,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.51963273087976,
            "unit": "iter/sec",
            "range": "stddev: 0.0018822221501131756",
            "extra": "mean: 181.1714744000028 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.644271753374069,
            "unit": "iter/sec",
            "range": "stddev: 0.08773511324208114",
            "extra": "mean: 1.5521400631999966 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c3f688ed1453cd563834499924425f537186311b",
          "message": "chore(deps): update all pre-commit dependencies (#377)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T05:31:33Z",
          "tree_id": "e1258aecd8d4199db7f822e7167275324b2027cc",
          "url": "https://github.com/jvllmr/flay/commit/c3f688ed1453cd563834499924425f537186311b"
        },
        "date": 1794202382730,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.502797673932668,
            "unit": "iter/sec",
            "range": "stddev: 0.0024198484561155057",
            "extra": "mean: 153.77996519999897 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.865603741973119,
            "unit": "iter/sec",
            "range": "stddev: 0.04500659606145239",
            "extra": "mean: 1.1552630280000045 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "017b0f24dec8acca1ffef9385605bcad8cbb6b48",
          "message": "chore(deps): update all pre-commit dependencies (#378)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-16T03:07:43Z",
          "tree_id": "b1d58d727f32b960e4b64d5b63380f2149e8d1fe",
          "url": "https://github.com/jvllmr/flay/commit/017b0f24dec8acca1ffef9385605bcad8cbb6b48"
        },
        "date": 1794798575372,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.113532405522522,
            "unit": "iter/sec",
            "range": "stddev: 0.001451494841097288",
            "extra": "mean: 195.5595312000014 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.6777312244049128,
            "unit": "iter/sec",
            "range": "stddev: 0.03214098961440808",
            "extra": "mean: 1.4755111819999995 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "779e1a7119c9646a2d7d34839a85e90f5621b6bf",
          "message": "chore(deps): update all rust non-major dependencies to 0.0.22 (#379)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-16T06:07:58Z",
          "tree_id": "433cb845f48977a8a767bc7740ddf315442e6a89",
          "url": "https://github.com/jvllmr/flay/commit/779e1a7119c9646a2d7d34839a85e90f5621b6bf"
        },
        "date": 1794809370610,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.786052162281982,
            "unit": "iter/sec",
            "range": "stddev: 0.0013200381953004366",
            "extra": "mean: 147.3610836000006 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.882564892665703,
            "unit": "iter/sec",
            "range": "stddev: 0.08660509031502947",
            "extra": "mean: 1.133061158800001 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2e01021ebea3aac8bcfa3f018fa3c3b1074a92c",
          "message": "chore(deps): update pre-commit hook astral-sh/uv-pre-commit to v0.13.9 (#380)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T15:50:15Z",
          "tree_id": "7f602b0483bda3318de87bde285ac1d6f60fe144",
          "url": "https://github.com/jvllmr/flay/commit/c2e01021ebea3aac8bcfa3f018fa3c3b1074a92c"
        },
        "date": 1795017429704,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 4.925409407836792,
            "unit": "iter/sec",
            "range": "stddev: 0.0021699434201761115",
            "extra": "mean: 203.0288077999984 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.6758542045731083,
            "unit": "iter/sec",
            "range": "stddev: 0.02696839947407087",
            "extra": "mean: 1.4796090536000037 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b61aa006687787ea809dd4697c3ee58b80efbb5",
          "message": "chore(deps): lock file maintenance (#386)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T22:03:13Z",
          "tree_id": "62c68d691d3288cbc9bdcba21b302854e5cd417c",
          "url": "https://github.com/jvllmr/flay/commit/7b61aa006687787ea809dd4697c3ee58b80efbb5"
        },
        "date": 1795039496343,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.6976940033016525,
            "unit": "iter/sec",
            "range": "stddev: 0.03912315970246511",
            "extra": "mean: 175.50960079999527 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8131396972742841,
            "unit": "iter/sec",
            "range": "stddev: 0.06958745371354264",
            "extra": "mean: 1.2298009841999942 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8799518ba875df28d56136acc144f553e431b607",
          "message": "chore(deps): update dependency pytest to >=9.2.0,<9.3.0 (#381)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-19T07:10:02Z",
          "tree_id": "9a34cfd850094c932ec2d02540d2e926eb86a0aa",
          "url": "https://github.com/jvllmr/flay/commit/8799518ba875df28d56136acc144f553e431b607"
        },
        "date": 1795072328257,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 7.104788569236457,
            "unit": "iter/sec",
            "range": "stddev: 0.0011404986111648691",
            "extra": "mean: 140.75014199999885 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8942434615085266,
            "unit": "iter/sec",
            "range": "stddev: 0.02334008946643279",
            "extra": "mean: 1.1182636978000033 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee940f010d608117a2c03c983742cee6d1decf25",
          "message": "chore(deps): update all pre-commit dependencies (#387)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-23T02:15:22Z",
          "tree_id": "a2721396379f1785e8338f056be9599b54fb02c1",
          "url": "https://github.com/jvllmr/flay/commit/ee940f010d608117a2c03c983742cee6d1decf25"
        },
        "date": 1795400234205,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.0957485236525315,
            "unit": "iter/sec",
            "range": "stddev: 0.0017257925481276844",
            "extra": "mean: 196.2420232000028 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.6838182774842559,
            "unit": "iter/sec",
            "range": "stddev: 0.02235584475436981",
            "extra": "mean: 1.4623768228000074 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be1e60a917159981f8f19a53726643866f6b75f9",
          "message": "chore(deps): update all rust non-major dependencies to 0.0.23 (#388)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-23T07:41:48Z",
          "tree_id": "aff7f90e1421f621394e9f0ce3c8fc3702580b80",
          "url": "https://github.com/jvllmr/flay/commit/be1e60a917159981f8f19a53726643866f6b75f9"
        },
        "date": 1795419987178,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 3.95707549065737,
            "unit": "iter/sec",
            "range": "stddev: 0.0682215108309681",
            "extra": "mean: 252.71188339999924 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8565696951806723,
            "unit": "iter/sec",
            "range": "stddev: 0.05690778475754927",
            "extra": "mean: 1.1674473258000035 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68ca74bedb89c5379212b50d018dd355139dc771",
          "message": "chore(deps): update mshick/add-pr-comment action to v3 (#385)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T16:27:51+01:00",
          "tree_id": "d53a2bd4b01915fa16c5bc3e12b571d068d84836",
          "url": "https://github.com/jvllmr/flay/commit/68ca74bedb89c5379212b50d018dd355139dc771"
        },
        "date": 1795620564758,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.866712260262779,
            "unit": "iter/sec",
            "range": "stddev: 0.007931485057460618",
            "extra": "mean: 145.630100999999 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.795251926487574,
            "unit": "iter/sec",
            "range": "stddev: 0.17129453982046983",
            "extra": "mean: 1.257463159399998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e9bd14db63df5777b3dc59442923e0e2f062a5d",
          "message": "chore(deps): update docker/setup-buildx-action action to v4 (#383)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T15:46:05Z",
          "tree_id": "f371b7351ad1ef8f2517a323dc26059be042115f",
          "url": "https://github.com/jvllmr/flay/commit/6e9bd14db63df5777b3dc59442923e0e2f062a5d"
        },
        "date": 1795621682544,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.190794330679985,
            "unit": "iter/sec",
            "range": "stddev: 0.01000604156589896",
            "extra": "mean: 161.53016020000166 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8847728161151379,
            "unit": "iter/sec",
            "range": "stddev: 0.023642504197611876",
            "extra": "mean: 1.1302336394000008 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5280b8f4e0664b3fcd81c5a0fe85e7b81bd2dbc",
          "message": "chore(deps): update docker/metadata-action action to v6 (#382)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T16:01:43Z",
          "tree_id": "8a03418f9d91afe1251a45f3d9d0b9200c3d9f12",
          "url": "https://github.com/jvllmr/flay/commit/f5280b8f4e0664b3fcd81c5a0fe85e7b81bd2dbc"
        },
        "date": 1795622609639,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.442052855227025,
            "unit": "iter/sec",
            "range": "stddev: 0.010182112778860958",
            "extra": "mean: 155.23002099999985 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8336834026909604,
            "unit": "iter/sec",
            "range": "stddev: 0.05434093593415899",
            "extra": "mean: 1.1994961117999992 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfb1fa2f331cc26eab478e2b42f8c175b932b857",
          "message": "chore(deps): update github artifact actions (major) (#384)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-25T16:17:07Z",
          "tree_id": "9c257940479c228aea24441dfad0a83a5e15636b",
          "url": "https://github.com/jvllmr/flay/commit/dfb1fa2f331cc26eab478e2b42f8c175b932b857"
        },
        "date": 1795623526649,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.072454375965198,
            "unit": "iter/sec",
            "range": "stddev: 0.010618480937186692",
            "extra": "mean: 164.67805899999917 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.7643423567758019,
            "unit": "iter/sec",
            "range": "stddev: 0.040734192936953115",
            "extra": "mean: 1.3083142536000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3feea87952b4affc3899cc73b11d9a10de5f1646",
          "message": "chore(deps): update all pre-commit dependencies (#389)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-30T03:20:07Z",
          "tree_id": "d75357c5fbecbf794d6b636502aa2d2d4a640903",
          "url": "https://github.com/jvllmr/flay/commit/3feea87952b4affc3899cc73b11d9a10de5f1646"
        },
        "date": 1796008919655,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 4.162259891349489,
            "unit": "iter/sec",
            "range": "stddev: 0.16201095548865174",
            "extra": "mean: 240.25409899999772 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.7893254155381044,
            "unit": "iter/sec",
            "range": "stddev: 0.08131059252318422",
            "extra": "mean: 1.2669046001999988 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9774cadb077f7be1865cc94b7f0535192f08be1",
          "message": "chore(deps): update rust crate sha2 to v0.11.2 (#390)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-30T06:45:12Z",
          "tree_id": "ab62fad07e52ca3539381d1269d8ca11512db69b",
          "url": "https://github.com/jvllmr/flay/commit/b9774cadb077f7be1865cc94b7f0535192f08be1"
        },
        "date": 1796021212740,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 4.888433659261887,
            "unit": "iter/sec",
            "range": "stddev: 0.06753236809566614",
            "extra": "mean: 204.56450259999883 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8044560549498846,
            "unit": "iter/sec",
            "range": "stddev: 0.0640243263799985",
            "extra": "mean: 1.2430759813999999 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "feb7446fdcf11f18b49cb0c2f8ebabe17fec7df5",
          "message": "chore(deps): update pre-commit hook astral-sh/uv-pre-commit to v0.13.13 (#391)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T01:43:13Z",
          "tree_id": "6137a826ddd9addf40160987690496b6d7573481",
          "url": "https://github.com/jvllmr/flay/commit/feb7446fdcf11f18b49cb0c2f8ebabe17fec7df5"
        },
        "date": 1796607881158,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 4.512001634225355,
            "unit": "iter/sec",
            "range": "stddev: 0.07182457919745035",
            "extra": "mean: 221.631125399999 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8683990182222497,
            "unit": "iter/sec",
            "range": "stddev: 0.08883293333663145",
            "extra": "mean: 1.1515443696000005 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e16ccbeabb1ceb1224d361a5825621c44e57f0e9",
          "message": "chore(deps): update rust crate sha2 to v0.11.3 (#392)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T06:15:46Z",
          "tree_id": "0f43555bbee0f64772690ff70b8dc1eabed76136",
          "url": "https://github.com/jvllmr/flay/commit/e16ccbeabb1ceb1224d361a5825621c44e57f0e9"
        },
        "date": 1796624240629,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.682760170350862,
            "unit": "iter/sec",
            "range": "stddev: 0.029645981759815504",
            "extra": "mean: 175.97082580000176 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8398829882210199,
            "unit": "iter/sec",
            "range": "stddev: 0.04090352076652009",
            "extra": "mean: 1.1906420466000014 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e73ef090f7f6fc88df82620fdb935ccac1f23fdf",
          "message": "chore(deps): update all pre-commit dependencies (#393)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T03:11:22Z",
          "tree_id": "e17ba515d0eb2afa8ce1cd6ab71636d5d20bd1f1",
          "url": "https://github.com/jvllmr/flay/commit/e73ef090f7f6fc88df82620fdb935ccac1f23fdf"
        },
        "date": 1797217967146,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 4.65530391954721,
            "unit": "iter/sec",
            "range": "stddev: 0.10780517161379417",
            "extra": "mean: 214.80874659999927 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.7710341469280502,
            "unit": "iter/sec",
            "range": "stddev: 0.18536827778144174",
            "extra": "mean: 1.2969594200000016 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c24442b4bce10ccc213ab32b1a01833957e73414",
          "message": "chore(deps): update all rust non-major dependencies to 0.0.24 (#394)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T07:41:11Z",
          "tree_id": "4226ecc71c4866ad93f6fea6f05b0b0b79e82f9a",
          "url": "https://github.com/jvllmr/flay/commit/c24442b4bce10ccc213ab32b1a01833957e73414"
        },
        "date": 1797234179941,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 6.3810912807795965,
            "unit": "iter/sec",
            "range": "stddev: 0.0061405166358178",
            "extra": "mean: 156.71300659999758 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8644409111932051,
            "unit": "iter/sec",
            "range": "stddev: 0.04138314253822845",
            "extra": "mean: 1.1568170676000051 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5aac82790d147fc3fb7f322dca9fae18a99b9d6",
          "message": "chore(deps): update all pre-commit dependencies (#395)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-21T01:59:02Z",
          "tree_id": "f917cdb5d263bbaa55a5ede0d864ff56f6d14536",
          "url": "https://github.com/jvllmr/flay/commit/b5aac82790d147fc3fb7f322dca9fae18a99b9d6"
        },
        "date": 1797818459375,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.017549471346788,
            "unit": "iter/sec",
            "range": "stddev: 0.0008937244210245237",
            "extra": "mean: 199.3004764000034 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.6427387238941829,
            "unit": "iter/sec",
            "range": "stddev: 0.0279814349719129",
            "extra": "mean: 1.5558421530000033 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb94d0bc6d8822546d8542542c4157ea8f381340",
          "message": "chore(deps): update all non-major dependencies (#397)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-28T01:52:55Z",
          "tree_id": "9a939286b67d050bd4d77b2e070650aa12a32d37",
          "url": "https://github.com/jvllmr/flay/commit/eb94d0bc6d8822546d8542542c4157ea8f381340"
        },
        "date": 1798422881348,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_integration.py::test_integration_pre_commit",
            "value": 5.868531327864078,
            "unit": "iter/sec",
            "range": "stddev: 0.0077326967710862875",
            "extra": "mean: 170.40038539999784 msec\nrounds: 5"
          },
          {
            "name": "tests/test_integration.py::test_integration_fastapi",
            "value": 0.8004598716245157,
            "unit": "iter/sec",
            "range": "stddev: 0.02317867095975185",
            "extra": "mean: 1.2492818634000002 sec\nrounds: 5"
          }
        ]
      }
    ]
  }
}