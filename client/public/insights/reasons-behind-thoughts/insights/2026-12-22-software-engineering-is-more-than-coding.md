# Reasons Behind Thoughts: Software Engineering Is More Like Reading the Game Than Writing Code

> *Writing code is an act of execution. Engineering is the judgment that
> determines what should be executed, why, and whether the result is
> appropriate.*

------------------------------------------------------------------------

## Why This Thought Exists

Software engineering is often misunderstood.

A common assumption is that software engineering is primarily about
writing code. A requirement arrives, a developer translates it into an
implementation, the feature is tested, and the application is delivered.

Cricket is often described just as simply.

The bowler delivers the ball. The batter plays a shot. One succeeds, and
the other fails.

Both descriptions are technically correct. Neither explains what makes
the people involved effective.

While reflecting on cricket, I began noticing that the contest between a
batter and a bowler is not simply about delivering a ball or hitting it.
Both players are reading the situation, observing each other,
recognising patterns, anticipating possibilities and adapting their
decisions.

That made me think about software engineering.

A developer may write code that implements a requirement. But
engineering involves much more than producing that implementation. It
involves understanding the problem, deciding what should be built,
evaluating constraints, anticipating failure, choosing trade-offs and
verifying whether the resulting system behaves as intended.

The connection became clearer when I considered the game from both
sides: the bowler's perspective and the batter's perspective.

## The Simplified View: A Delivery and a Shot

A simplified view of cricket looks like this:

1.  The bowler delivers the ball.
2.  The batter attempts to hit it.
3.  The result is recorded.

A simplified view of software development looks like this:

1.  A requirement arrives.
2.  A developer writes code.
3.  The feature is delivered.

These descriptions focus on visible actions. They leave out the
reasoning that shapes those actions.

A batter does not decide every shot only after the ball reaches them.
The batter is already observing the bowler, the field and the match
situation. A bowler does not simply repeat a delivery without
considering the batter's response. The bowler is also observing and
adapting.

Likewise, an engineer should not begin and end with implementation. The
code is visible, but the decisions behind it determine whether it is the
right solution.

## The Bowler's Perspective: Read the Batter, Then Adapt

Imagine a young, aggressive batter facing an experienced bowler.

The batter starts confidently. A few boundaries follow. The run rate
increases, and the bowling side begins to feel pressure.

The bowler may initially be attacked. Experience does not guarantee that
every delivery will succeed. But an experienced bowler does not
necessarily continue with the same approach.

The bowler starts observing the batter.

-   Which deliveries does the batter prefer to attack?
-   Does the batter favour the leg side or the off side?
-   Does the batter move across the crease?
-   Is the batter comfortable against full-length deliveries?
-   Does the batter commit to a shot early?
-   Does the batter struggle against a change of pace or length?
-   How does the batter respond when the field placement changes?

Each delivery provides information. The bowler gradually builds an
understanding of the batter's tendencies.

Suppose the batter has been attacking full tosses and deliveries in a
particular area. The bowler recognises that pattern and changes the
plan. The next delivery may be a yorker. The batter, expecting another
opportunity to attack, commits to the wrong shot and loses the wicket.

The important part is not merely that the bowler delivered a yorker. The
bowler observed a pattern, understood the batter's expectation and
adapted the next action.

That is a form of reasoning under uncertainty.

### Sometimes the bowler wants the batter to attack

There is a more subtle part of the game.

A bowler does not always need to prevent the batter from hitting the
ball. Sometimes the bowler deliberately offers a delivery that looks
favourable to the batter.

The bowler may understand the batter's preferred shot and anticipate the
likely direction or trajectory. The field is positioned to take
advantage of that expectation.

The batter sees an opportunity and attacks. The ball travels into the
air, and a fielder completes the catch.

The bowler has used the batter's own expectation as part of the plan.

This is not simply about delivering a difficult ball. It is about
understanding how another player is likely to make a decision and
shaping the situation around that decision.

### The engineering connection

An engineer also needs to understand how a system, a user, a dependency
or an external condition may behave.

A feature can work under the expected path and still fail when the
surrounding conditions change. An engineer investigates patterns,
identifies assumptions and considers how the system may respond to
different inputs.

For example, a backend endpoint may work correctly when one user makes a
request. That does not establish that it will behave correctly when
hundreds of requests arrive concurrently. A database query may return
the expected result for ordinary data but become slow as the dataset
grows. An authentication flow may work during login while leaving an
authorization gap in a different API.

The engineering task is not merely to make the expected path work. It is
to understand the range of situations the system must handle.

## The Batter's Perspective: Do Not Assume the Next Delivery

Now consider the same contest from the batter's side.

A young batter faces three similar deliveries. All three are relatively
easy to attack. The batter begins to expect the fourth delivery to be
similar.

The mind has already formed a prediction. The batter prepares the shot
early.

But the bowler changes the delivery. A yorker arrives. The batter has
committed too soon and cannot adjust appropriately. The ball reaches the
stumps.

The problem is not necessarily that the batter lacks the ability to play
a yorker. The problem is that the batter relied too heavily on previous
deliveries and failed to update their understanding of the current
situation.

An experienced batter approaches the situation differently.

The batter observes:

-   The bowler's grip and wrist position.
-   The release point.
-   The run-up and rhythm.
-   The previous deliveries.
-   The field placement.
-   The match situation.
-   The possibility of a variation.

Previous deliveries are useful evidence, but they do not guarantee what
comes next. The batter continuously updates their understanding and
remains prepared to adjust.

This is why good batters are not simply reacting. They are anticipating
possibilities while remaining responsive to new information.

### Knowing when to hit matters as much as knowing how to hit

A batter may have the ability to hit a six. That does not mean every
delivery should be attacked.

The batter must consider:

-   Which delivery is worth attacking?
-   Which delivery should be defended?
-   When should a risky shot be avoided?
-   When is it better to rotate the strike?
-   When should the wicket be protected?
-   What does the match situation demand?

The ability to execute a shot does not automatically make that shot the
right decision.

**Capability tells you what you can do. Judgment helps you decide what
you should do.**

This distinction is central to engineering.

A developer may be capable of implementing a feature, introducing a
framework or adding another service. The engineer must still decide
whether that feature, framework or service is appropriate for the
problem.

## Coding, Development and Engineering Are Related, but Not Identical

The terms *coding*, *development* and *software engineering* are often
used interchangeably. In everyday industry conversations, job titles and
responsibilities can overlap. The distinction here is conceptual rather
than an attempt to impose rigid job-title boundaries.

Coding is the act of expressing instructions in a programming language.

Development is the broader activity of building, modifying and
maintaining software.

Engineering includes the systematic reasoning used to understand the
problem, design a suitable solution, implement it, validate it and
evolve it under real constraints.

Coding is important. Development is important. Neither alone captures
the full responsibility of engineering.

Consider an application that needs to manage product inventory.

A developer can implement the requested screens and APIs. But
engineering questions begin before and continue after those components
are written:

-   What are the actual business rules?
-   Which data relationships must be preserved?
-   What happens when two customers try to purchase the final item?
-   Which users are allowed to update stock?
-   How should failed operations be recovered?
-   What level of availability is required?
-   How much complexity can the team maintain?
-   What should happen when an external dependency is unavailable?

The implementation is one part of the answer. The reasoning determines
whether it is a suitable answer.

## Requirements Are Not the Entire Game

A requirement document is important, but it is not the complete system.

Business priorities can change. Users may reveal needs that were not
initially obvious. Dependencies can introduce constraints. A feature
that appears straightforward may expose security, data or operational
concerns during implementation.

An engineer should treat requirements as the starting point for
understanding, not as a substitute for understanding.

Imagine a business asking for an e-commerce application. An AI tool may
be able to generate authentication, a product catalogue, a shopping
cart, payment integration, an admin dashboard, analytics, notifications
and a recommendation engine.

But should every application include all of those features?

Does the business need a recommendation engine? Does it need real-time
analytics? Does it have the budget and operational capacity to maintain
multiple services? Would a simpler implementation satisfy the actual
need more reliably?

The fact that a feature can be generated does not mean it should be
built.

Engineering is not about implementing everything that is possible. It is
about identifying what is necessary and choosing an appropriate solution
within the constraints.

## Field Placement and Software Architecture

Field placement in cricket is not random.

A captain considers the batter's strengths, the bowler's capabilities,
the pitch, the match situation and the intended strategy. The field is
arranged to support a particular plan.

Software architecture has a similar purpose.

Architecture is not merely a diagram or a collection of components. It
represents decisions about how the system should behave and how its
responsibilities should be organised.

Every architectural decision carries assumptions:

-   How much traffic is expected?
-   What level of availability is required?
-   Which components need to scale independently?
-   What happens when a dependency fails?
-   Which operations require transactional consistency?
-   Where should authorization be enforced?
-   How will the system be monitored and recovered?
-   What can the team realistically operate and maintain?

Consider a small team with a limited budget and a short delivery
timeline. The team needs to build a relatively straightforward business
application. A microservices architecture may offer independent
deployment and scaling, but it also introduces distributed
communication, service discovery, deployment complexity, monitoring
requirements and additional operational work.

A modular monolith may be more appropriate for that team and workload.

Now consider a larger system with independently evolving domains,
multiple teams and different scaling requirements. The trade-offs may
lead to a different decision.

There is no universally correct architecture. The right choice depends
on the system's needs and constraints.

A cricket captain does not place every fielder in the same position for
every batter. An engineer should not apply the same architectural
pattern to every application.

## Database Design: Understand the Workload Before Choosing the Technology

Database selection is another place where engineering judgment matters.

It is tempting to begin with a familiar or fashionable technology. But
the first questions should concern the data and how the application uses
it.

-   What kind of data is being stored?
-   What relationships exist?
-   What operations will the application perform?
-   What are the expected read and write patterns?
-   Are transactions required?
-   What consistency guarantees are needed?
-   How will concurrent operations behave?
-   What are the backup and recovery requirements?

Consider an inventory system with one item remaining. Two customers
attempt to purchase it at nearly the same time. Both requests read the
available stock as one. If the application does not handle concurrency
correctly, both may proceed and the system may accept two orders for one
item.

The database may be functioning as designed. The application may even
pass basic tests. Yet the business outcome is incorrect.

The engineering problem is to decide how the system should handle
concurrent operations and enforce the required guarantees.

The database should be selected and designed according to the data
model, workload, consistency requirements and operational constraints,
not simply because a particular technology is popular.

## Security: A Working Feature Can Still Be the Wrong Solution

A feature can appear to work while the system remains insecure.

Imagine an application that authenticates users successfully. The login
process works and the dashboard loads. But suppose a backend endpoint
accepts a user ID from a request parameter and retrieves that user's
information without independently checking whether the authenticated
user is authorised to access it.

The feature may appear functional. The security boundary is broken.

Authentication establishes identity. Authorization determines what that
identity is allowed to do. They are related, but they are not
interchangeable.

An engineer must ask:

-   Can one user access another user's information?
-   Are permissions enforced by the backend?
-   Can a user perform an operation without the required authority?
-   Are sensitive operations protected?
-   Are external inputs validated?
-   What happens when a token is expired or revoked?
-   Are secrets and sensitive data exposed in logs or responses?

The happy path is only one part of the system. Engineering also requires
understanding the paths that must not succeed.

## Production Systems and the Need to Observe

A system in production behaves in an environment that is larger than the
code itself.

Users send unexpected inputs. Dependencies become slow or unavailable.
Traffic changes. Data grows. Infrastructure experiences failures.
Background jobs stop progressing.

Logs, metrics, traces, monitoring and alerts help engineers understand
what the system is actually doing.

A request may become unusually slow because a database connection pool
is exhausted. An API may return errors because an external dependency is
unavailable. A background process may repeatedly fail because of a data
condition that was not considered during development.

Without observability, engineers are left with assumptions.

With useful observability, they have evidence to investigate.

These tools are not merely operational accessories. They are part of
understanding and maintaining a running system.

## The Connection to AI: Generation Is Not the Same as Engineering

The cricket analogy also helps explain how I think about AI-assisted
development.

AI can generate code, suggest architectures, create tests, explain
unfamiliar concepts and produce documentation. Its capabilities are
increasingly useful.

But generating a possibility is not the same as deciding that the
possibility is appropriate.

An AI coding agent may report:

-   Authentication implemented.
-   Validation added.
-   Database issue fixed.
-   Tests generated.
-   Documentation updated.

That summary is a claim about the work. The actual code changes are
evidence of what was modified.

The engineer should inspect the diff, understand the scope of the
changes, evaluate the implementation and verify the resulting behaviour.

A summary can sound convincing while the changes contain an incorrect
assumption, an unrelated modification, a missing authorization check or
a regression.

This is why reviewing actual changes matters. The engineer must not
treat an agent's description of its work as proof that the work is
correct.

### AI can make a technically valid operation that is operationally dangerous

There is another distinction worth making: execution permission is not
the same as decision authority.

An AI agent may be able to execute a database command. The command may
be syntactically valid and may complete successfully. But what if it
runs against production instead of development? What if it deletes data
that the application depends on?

The operation can succeed technically while being wrong operationally.

Systems that allow agents to act need appropriate safeguards:

-   Least-privilege permissions.
-   Separation between development and production environments.
-   Explicit approval for destructive operations.
-   Verified backups.
-   Tested recovery procedures.
-   Audit logs.
-   Controlled migrations.

The more consequential an operation is, the stronger its safeguards
should be.

### Verification turns generated output into an engineering decision

Generated code still needs to be evaluated against the requirements and
the risks of the system.

Depending on the change, verification may involve unit tests,
integration tests, concurrency tests, static analysis, security checks,
code review, runtime validation or recovery testing.

Another AI model can provide an additional review, but agreement between
two models does not automatically establish correctness.

The evidence must be appropriate to the risk.

A small formatting change does not need the same verification effort as
a payment workflow, an authorization boundary or a production database
migration.

AI can help perform and accelerate parts of this work. The engineer
remains responsible for deciding what must be verified and whether the
evidence is sufficient.

## The Engineer's Leverage: Judgment, Ownership and Documentation

The bowler reads the batter and adapts. The batter reads the bowler and
chooses when and how to respond. Both use information to make decisions.
Neither can rely blindly on the previous delivery.

Engineering follows the same principle.

An engineer must understand the problem, recognise changing conditions,
evaluate possible solutions and decide what should happen next.

This does not mean AI cannot contribute to reasoning. AI can help
explore alternatives, question assumptions, identify possible edge cases
and explain trade-offs. It can become a valuable collaborator.

But the engineer needs enough knowledge to evaluate its suggestions.
Without that knowledge, it becomes difficult to recognise when a
generated solution is inappropriate.

This is also why documentation matters.

Documentation is often treated as something to produce after
implementation. But documenting decisions preserves the reasoning behind
the system.

It is useful to record:

-   What was decided.
-   Why that decision was made.
-   Which alternatives were considered.
-   Which constraints influenced the choice.
-   Which trade-offs were accepted.
-   What assumptions may need to be revisited.

AI can generate documentation, but the engineer must ensure that it
reflects the actual implementation and the real reasoning behind it.

Documenting only what was built explains the result. Documenting why it
was built that way preserves the decision.

## Final Understanding

The more I reflect on cricket and software engineering, the less I see
either as a simple contest of execution.

The bowler does more than deliver the ball. The bowler observes,
anticipates and adapts.

The batter does more than hit the ball. The batter reads the situation,
evaluates risk and decides when and how to attack.

Likewise, software engineering is more than writing code. Development is
an important part of the work, but engineering also involves
understanding systems, questioning assumptions, evaluating constraints,
making decisions and verifying outcomes.

AI makes implementation faster and expands what an engineer can explore.
That makes sound judgment more important, not less.

**An engineer's leverage is human judgment: understanding the system,
verifying what AI produces and deciding how AI should work. As long as
you can apply your intelligence appropriately, you are not simply
replaceable by a tool. Build the skills to integrate your engineering
knowledge with sound judgment and AI capabilities. Do not be afraid of
AI. Treat it as your collaborator, make deliberate decisions, guide it
accordingly and take ownership of the outcome.**

And document those decisions.

Documentation is an underestimated part of engineering. AI can generate
it, but you must ensure that it accurately captures what was decided and
why.

Be an engineer. Make AI your leveraged collaborator.

**AI won't replace you. The one who makes AI their collaborator will.**

------------------------------------------------------------------------

## Author

**Ramalingam Jayavelu**

Portfolio: [linga.engineer](https://linga.engineer)\
GitHub: [github.linga.engineer](https://github.linga.engineer)\
LinkedIn: [linkedin.linga.engineer](https://linkedin.linga.engineer)\
LeetCode: [leetcode.linga.engineer](https://leetcode.linga.engineer)\
Blogs: [blogs.linga.engineer](https://blogs.linga.engineer)\
Email: <contact@linga.engineer>

------------------------------------------------------------------------

#softwareengineering #engineering #systems thinking #cricket
#decisionmaking #softwarearchitecture #systemdesign
#artificialintelligence #aiassisteddevelopment
