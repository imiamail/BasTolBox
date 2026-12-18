# 3D performance QA

Static inspection of virtual-build-3d.js (426246 source characters at inspection) found Babylon engine hardware scaling, render loop skipping work when document.hidden, mesh batching in groups of up to 80, scene and engine disposal in stop(), resize observer and pagehide cleanup. These mechanisms exist but their effectiveness is not measured.

Suggested staging tests: generate 5-, 10-, 20-floor buildings where supported; measure median and p95 frame time, draw calls, active meshes, load/rebuild duration and memory trend. Repeat open/close and floor changes 20 times; verify resource counts return near baseline. Test background/foreground, pagehide/back-forward restoration, WebGL context loss, orientation change, touch gestures, thermal throttling and low-memory devices. Compare performance with HVAC animations enabled/disabled and interior/overview modes. Check resize observer callback frequency and lifecycle; inspect whether mesh batching disposes source meshes correctly. Avoid changing rendering quality without measured evidence.

Suggested initial mobile target: sustained 30 FPS (33.3 ms frame budget), with 60 FPS desirable on capable devices. Targets are not measured results. No runtime changes or live browser profiling performed.
