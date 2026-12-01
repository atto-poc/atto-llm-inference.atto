# atto-llm-inference.atto

Inference sessions, KV-cache lifecycle, batching, token streaming and cancellation.

## Proof of concept

Use a local model or mock backend and verify cancellation releases its cache budget.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

Proposed work, not verified functionality. Preserve existing evidence and holds.

**First executable demo:** Run a tiny synthetic transformer and compare logits with reference.

### Architecture
- tensor kernels
- model loader
- KV cache
- bounded batch scheduler

Use typed operations, explicit state ownership, bounded queues and replaceable I/O adapters.

### Milestones
1. Define state, operations, errors, package entry point and deterministic reference fixture.
2. Implement the components above and compare the demo against the reference.
3. Add applicable concurrency, cancellation, backpressure, resource bounds and negative tests.
4. Add applicable persistence and networking; exercise interruption, duplication and recovery.
5. Check domain invariants through property tests and bounded model checking or SMT where appropriate; record assumptions and counterexamples.
6. Qualify real guest execution and benchmark throughput, p50/p95/p99 latency, peak memory and allocations on pinned workloads.

### Acceptance
- Numeric tolerance explicit; cache bounds and deterministic decoding verified.
- Distinguish planned, implemented, executed, host-only, unsupported and NOT_EXECUTED; zero-step CI is not evidence.
- Test applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS independently. AOT/zero guest GC are targets where supported; pin source/compiler SHAs and runner receipts.
- Keep reproducible fixtures and report compiler/runtime/library gaps upstream.

Layout: `src/` domain/adapters, `tests/` fixtures, `formal/` models, `bench/` workloads, `docs/` evidence. See [spec](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

**Components:** Tensor adapter, model manifest, tokenizer, inference scheduler, KV cache. Explicit ownership, typed interfaces and bounded queues.

### Algorithm and implementation order
Start with tiny synthetic transformer weights and CPU reference; implement finite tensor validation, bounded context and deterministic greedy decode; batch only after logits comparison. Use licensed model artifacts and verified manifests.

### Executable acceptance workload
Compare logits/token IDs to reference within specified tolerance, test empty/oversized prompt and cancellation; run small licensed model only after baseline.

### Formal obligations
Shape and bounds safety, numerical tolerance and per-request cache isolation. Document bounds, assumptions and counterexamples.

### Benchmark
Tokens/sec, time to first token, cache bytes and peak memory. Pin source/compiler SHAs, workload and executed runner; measure allocations and peak memory.

### Delivery gates
1. Deterministic Atto fixture and negative tests.
2. Actual guest integration and bounded-resource/failure tests.
3. Formal checks and applicable backend parity; report unsupported and NOT_EXECUTED explicitly. AOT and zero-guest-GC require measured evidence.
<!-- /atto-poc-implementation-v2 -->
