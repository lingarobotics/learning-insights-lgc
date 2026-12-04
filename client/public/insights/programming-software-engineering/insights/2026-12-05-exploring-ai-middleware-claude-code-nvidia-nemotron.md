# Exploring AI Middleware --- Connecting Claude Code with NVIDIA Nemotron Through LiteLLM

**Day 536 of Learning at No Cost \| Midnight Learning**\
**Date:** 5 December 2026\
**Exploration time:** 12:15 AM -- 3:15 AM

------------------------------------------------------------------------

## 1. Context --- A Different Kind of Terminal Session

Tonight, I commanded my own Monstrodestrux (laptop).

I've used terminals and command prompts before. But this session felt
different. I wasn't simply copying commands from a tutorial or running a
sequence of instructions without understanding them. I was learning the
commands as I used them: asking what each option did, understanding how
the pieces fitted together, and using that knowledge to orchestrate my
own computer system.

From **12:15 AM to 3:15 AM**, I spent three hours exploring. The initial
setup took roughly 30 minutes. The rest of the session was spent
learning PowerShell commands, configuring the environment, testing
connections, checking the running services and understanding what I had
actually put together.

That distinction matters to me. The goal wasn't just to make something
run. It was to understand what I was asking my computer to do.

## 2. What I Wanted to Explore

Until now, I had primarily been using **Cline** as my AI coding harness
inside VS Code. I wanted to explore another way of working with an AI
model, so I connected **Claude Code** to **NVIDIA Nemotron** through a
locally hosted **LiteLLM** gateway.

The architecture I explored was:

``` text
Claude Code
     |
     v
LiteLLM (locally hosted middleware)
     |
     v
NVIDIA Nemotron
```

The important idea was to separate the model from the agentic harness
and the middleware layer.

-   **NVIDIA Nemotron** is the model providing the underlying
    language-model capabilities.
-   **Claude Code** is the agentic coding harness I wanted to explore.
-   **LiteLLM** sits between the harness and the model provider,
    exposing a compatible API interface and routing requests to the
    configured model.

I had already been using Cline. Now I wanted to understand how a
different harness behaves when connected to a model through a middleware
layer. My next step is to compare Cline and Claude Code under the same
model conditions, rather than assume that one is better based on the
interface alone.

![Claude Code connected through LiteLLM middleware to a third-party
model
provider](/images/images-from-learning/claude-code-chat-is-open-agentic-system-third-party-provider-the-model-litellm-middleware.png)

## 3. Creating an Isolated Workspace

I started by creating a separate directory for the gateway instead of
mixing its configuration with an existing application repository.

Using Windows PowerShell 5.1:

``` powershell
New-Item -ItemType Directory -Force "C:\Users\Ramalingam\ai-gateway"
Set-Location "C:\Users\Ramalingam\ai-gateway"
```

This gave the gateway its own workspace for its configuration and
environment file.

I used a `config.yaml` file to define the model alias and provider
configuration. The important idea was that the harness could use a
stable model name, while LiteLLM handled the mapping to the NVIDIA model
endpoint.

I also kept credentials in an environment file rather than writing
secret values directly into the configuration or command history. The
`.env` file was kept out of source control.

## 4. Launching LiteLLM with Docker

Once the configuration was in place, I launched LiteLLM as a Docker
container.

``` powershell
docker run -d `
  --name litellm-gateway `
  --restart unless-stopped `
  --env-file .env `
  --mount "type=bind,source=$((Get-Location).Path)\config.yaml,target=/app/config.yaml,readonly" `
  -p 127.0.0.1:4000:4000 `
  docker.litellm.ai/berriai/litellm:latest `
  --config /app/config.yaml
```

A few options were worth understanding rather than merely memorizing:

-   `-d` runs the container in the background.
-   `--name` gives the container a predictable name.
-   `--restart unless-stopped` asks Docker to restart it unless I
    deliberately stop it.
-   `--env-file .env` supplies environment variables to the container.
-   `--mount` makes the local configuration file available inside the
    container as a read-only file.
-   `-p 127.0.0.1:4000:4000` publishes the gateway port on the local
    loopback interface. This keeps the published service bound to the
    local machine rather than exposing it on every network interface.
-   `--config /app/config.yaml` tells LiteLLM which configuration file
    to load.

This was one of the useful parts of the session: a Docker command
stopped looking like one long instruction and started looking like a
collection of deliberate configuration choices.

I checked the running container and its startup output to confirm that
LiteLLM had started and loaded the configuration.

![LiteLLM running in the PowerShell
terminal](/images/images-from-learning/lite-llm-showing-in-powershell-terminal-showing-its-installed.png)

## 5. Checking Whether the Gateway Was Alive

After starting the container, I checked its health endpoint from
PowerShell:

``` powershell
Invoke-RestMethod -Uri "http://127.0.0.1:4000/health/liveliness"
```

The response was:

``` text
I'm alive!
```

That little response genuinely made me smile.

Think about it: a system has no life or consciousness, yet it responds
with **"I'm alive!"**

Ha ha! It is code and commands doing their job. A human has an idea,
reasons about what should happen, writes the logic and programs the
system. The system executes those instructions and returns the response
it was designed to produce.

For a moment, that tiny health-check message felt unexpectedly funny. It
also reminded me of the difference between human thought and programmed
execution.

Technically, this endpoint confirmed that the service was alive and
responding. It did not, by itself, prove that every model request would
succeed. That required testing the actual API paths too.

## 6. Testing API Compatibility

The next step was to check whether the gateway could communicate with
the configured model through the API interfaces I needed.

I tested:

``` text
/v1/chat/completions
/v1/messages
```

The first is the OpenAI-compatible Chat Completions route. The second is
the Anthropic Messages route.

Both tests returned successful responses from NVIDIA Nemotron through
LiteLLM.

This was an important distinction in the architecture. Claude Code
expects an Anthropic-compatible interface, while other clients may use
an OpenAI-compatible interface. LiteLLM can expose compatible routes and
route requests to the configured provider, subject to the features
supported by the integration.

The gateway was no longer just a container that started successfully. I
had also tested the request paths needed for the integration.

## 7. Installing and Connecting Claude Code

After testing the gateway, I installed Claude Code using its PowerShell
installer:

``` powershell
irm https://claude.ai/install.ps1 | iex
```

I then configured the connection using environment variables:

``` powershell
$env:ANTHROPIC_BASE_URL = "http://127.0.0.1:4000"
$env:ANTHROPIC_AUTH_TOKEN = $masterKey
$env:ANTHROPIC_MODEL = "nemotron-agent"
```

Here, `nemotron-agent` was the model alias I had defined in LiteLLM. The
base URL directed Claude Code to my local gateway, and the
authentication token was supplied through an environment variable rather
than hard-coded into the project.

I also explored a small Windows-specific detail. Environment variables
set with `$env:` in PowerShell are available to that PowerShell process
and its child processes. They do not automatically become persistent
settings for every future terminal session.

I wanted this configuration to be reusable across projects, so I
explored Windows User-level environment variables. That allowed the
settings to be stored at the user scope instead of repeating the
configuration in every repository. Newly launched processes can inherit
those updated values; applications that were already open may need to be
restarted to pick them up.

This was a useful lesson in the difference between a process-level
environment and persistent user-level configuration.

## 8. What I Understood About the Architecture

The biggest learning from this experiment was that an AI application is
not just a model.

There are multiple layers involved:

``` text
Application or Developer
          |
          v
Agentic Harness
          |
          v
Middleware / Model Gateway
          |
          v
Model Provider
          |
          v
Language Model
```

The **model** provides the underlying language-model capabilities.

The **agentic harness** determines how the model is used within a
working environment: how it interacts with tools, files, terminals,
context, permissions, planning and execution.

The **middleware** provides an integration layer between clients and
model providers. Depending on its capabilities and configuration, it can
handle API compatibility, request routing and provider-specific
connection details.

These layers have different responsibilities. Understanding that
separation makes it easier to reason about where a problem might exist:
in the harness, the gateway configuration, the provider connection or
the model request itself.

## 9. What I Want to Explore Next

I have used Cline, and now I have connected Claude Code to the same
model infrastructure through LiteLLM. I want to compare their behaviour
systematically.

Some questions I want to investigate:

-   How does each harness manage context?
-   How do their tool-use and terminal workflows differ?
-   How do permissions and execution controls work?
-   How do they plan and handle multi-step tasks?
-   What changes when the model remains the same but the harness
    changes?

I don't want to conclude that one is better simply because one feels
different. I want to understand the architectural and behavioural
differences through actual experiments.

## 10. Future Engineering Ambition --- ENTREMISE

This exploration also connects to something I want to build in the
future: **ENTREMISE**.

ENTREMISE is my intended AI middleware infrastructure. I want to explore
how to build a system that can connect different model providers,
agentic harnesses and applications through a middleware architecture
that I understand and control.

LiteLLM is the existing middleware I used in this experiment. ENTREMISE
is a future engineering ambition, not a product I have already built.

There is a lot I still need to learn before attempting it: API design,
provider integration, protocol compatibility, authentication, routing,
observability, reliability and the trade-offs involved in supporting
different clients and models.

For now, this experiment gave me a practical starting point.

## 11. My Takeaway

The initial setup took around 30 minutes. But the real value of the
three-hour session was everything I learned while making the system
work.

I learned commands by using them, understood Docker options by
configuring a real container, explored environment-variable scopes by
solving a practical configuration problem, and tested API compatibility
instead of assuming that a successful startup meant the integration was
complete.

I didn't build a new middleware product tonight. I explored an existing
one, connected systems through it and developed a clearer understanding
of the architecture I may build in the future.

I am not interested in simply using AI tools. I want to understand,
connect, evaluate and engineer the layers beneath them.

**AI-assisted. Engineer-owned.**

---

## Author

**Ramalingam Jayavelu**

Portfolio: [linga.engineer](https://linga.engineer)\
GitHub: [github.linga.engineer](https://github.linga.engineer)\
LinkedIn: [linkedin.linga.engineer](https://linkedin.linga.engineer)\
LeetCode: [leetcode.linga.engineer](https://leetcode.linga.engineer)\
Blogs: [blogs.linga.engineer](https://blogs.linga.engineer)\
Email: <contact@linga.engineer>
