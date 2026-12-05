# context-fill

A Claude Code mod that shows how full the session's context window is, in a row above the prompt: the percentage and the token count, colored green to yellow to red as it fills.

```
42% · 84k
```

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install context-fill --marketplace NirGavrielov/context-fill
```

From a shell:

```
claude plugin install context-fill --marketplace NirGavrielov/context-fill
```

Answer `y` to add the marketplace, then choose the user scope.

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `NirGavrielov/context-fill`, then Add plugin.

This repository is private: installing needs read access on GitHub and a git credential for github.com on your machine (an SSH key, or `gh auth login` then `gh auth setup-git`).
