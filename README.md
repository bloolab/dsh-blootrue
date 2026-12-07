# BlooTrue plugin for DeepSeek Harness

Show your real reviews from Google, Facebook, Trustpilot, Yelp and 30+ other
platforms on any website. This plugin connects DeepSeek Harness (DSH) to your
BlooTrue account, so the agent can find your widget, give you the right embed
code for your site builder or framework, and place it once.

## What it does

The plugin registers BlooTrue's MCP server, `https://api.blootrue.com/mcp`,
with the Host's shared MCP manager while the plugin is on. You connect your
BlooTrue account once from the plugin's page on the **Plugins** page (OAuth in
the browser). The agent then gets these tools, loaded on
demand:

- `mcp__blootrue__list_my_widgets`: your widgets, their ids, and whether each is live on a site.
- `mcp__blootrue__get_embed_code`: the exact embed code and install steps for your stack.
- `mcp__blootrue__get_widget_status`: where a widget is live and how often it was viewed.
- `mcp__blootrue__search_business` and `mcp__blootrue__create_widget`: find your business on Google and make its reviews widget, with the embed code.
- `mcp__blootrue__configure_widget`: change a widget's style, theme, colour or name.
- `mcp__blootrue__start_widget`: a link to make a widget on another review platform.

The model is told to paste the embed code exactly as given and never to write
or rewrite reviews, ratings or review counts: the widget shows them.

## Install

```sh
dsh plugin --profile web add dsh-blootrue
```

Or from GitHub: `dsh plugin --profile web add github:bloolab/dsh-blootrue`.
Restart `dsh web`, open **Plugins**, switch on **BlooTrue plugin** and choose
**Connect BlooTrue**. Finish the sign-in in a browser on the same machine.

Needs DSH 0.2.3 or later (the MCP OAuth account support) and a profile with
the MCP manager, such as `web` or Desktop. You need a BlooTrue account; the
free plan works. No widget yet? Ask the agent and it gives you a link to make
one.

## Try it

- "Add my BlooTrue reviews widget to the testimonials section."
- "Show my Google reviews above the footer on the home page."
- "Which of my sites show my BlooTrue widget?"

## Sign out and uninstall

**Sign out** on the plugin's page deletes the grant DSH saved; widgets already
on your sites keep showing. To revoke access on BlooTrue's side too, open
Integrations in BlooTrue and disconnect DeepSeek Harness. Uninstalling the
plugin removes the tools; a saved grant stays in DSH's credentials store until
you sign out.

## Configure

Optional keys on the `blootrue` row in your profile's `cordis.patch.yml`:

| Key | Default | Meaning |
|---|---|---|
| `url` | `https://api.blootrue.com/mcp` | The MCP endpoint. |
| `toolLoading` | `on-demand` | `eager` sends all BlooTrue tools to every agent. |

## Links

- BlooTrue: https://www.blootrue.com
- Agents and MCP docs: https://www.blootrue.com/docs/agents
- Support: info@blootrue.com

MIT License, BlooLab Technologies Inc.
