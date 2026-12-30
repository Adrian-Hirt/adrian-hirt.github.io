---
title: "Pacta"
excerpt: "Pacta brings Eiffel-style Design by Contract to Java and Spring: preconditions, postconditions and class invariants as annotations, checked on every call."
collection: projects
daterange: "12/2026 - Today"
orderkey: 1
tagline: "Eiffel-style Design by Contract for Java and Spring, as an extra safety net for business rules."
status: "Active"
kind: "Side project"
group: "side"
tags: ["Java", "Spring Boot", "Byte Buddy", "Apache-2.0"]
image: "/images/projects/pacta_logo.png"
links:
  - { label: "GitHub", url: "https://github.com/Adrian-Hirt/pacta" }
---

**Design by Contract for Java and Spring**

In Eiffel, every method can state what it needs, what it promises and what always holds for its object, and the runtime checks it. Java has nothing like that built in. Pacta adds it with three annotations: `@Requires` for preconditions, `@Ensures` for postconditions and `@Invariant` for class invariants, written as Spring Expression Language (SpEL) expressions. The name comes from *pacta sunt servanda*: agreements must be kept.

It is meant as an extra safety net for business rules in Spring applications: a wrong balance should fail loudly at the call that caused it, not turn up days later as bad data.

```java
@Requires("#amount.signum() > 0")
@Ensures("balance == old(balance) + #amount")
public void deposit(BigDecimal amount) { ... }
```

### Features

- **Eiffel's rules:** Preconditions can only be weakened and postconditions only strengthened down a class hierarchy, including interfaces, generics and bridge methods. `old(...)` compares state before and after a call.
- **Clear blame:** A failed precondition is the caller's bug, a failed postcondition or invariant the implementation's. Each has its own exception type, and messages name the method and the clause.
- **Two ways to run:** A Spring Boot starter checks beans through an AOP proxy. A Java agent built on Byte Buddy checks inside the classes themselves, so JPA entities, objects created with `new` and calls an object makes to itself are covered too.
- **Safe to adopt:** A `log` mode reports violations as warnings and Micrometer metrics without changing behaviour, so it can run on existing code first. Argument values stay out of messages by default.
- **Plays well with transactions:** A violation inside a `@Transactional` method rolls the transaction back.

### Built with Tandem

Most of Pacta was planned and implemented by my software factory, [Tandem](/projects/tandem/): I wrote the goal and the design decisions, and its agents planned the work, built it in tasks and checked each other, across the core library, the starter and the agent.
