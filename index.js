/**
 * BlooTrue plugin for DeepSeek Harness: registers BlooTrue's MCP server with
 * the Host's shared MCP manager for this plugin's lifetime, tells the model
 * how to use it, and shows the BlooTrue account on the Plugins page while the
 * account registry runs. The manager owns the connection, OAuth
 * authorization, the saved grant and sign-out; once the user has connected,
 * the server's `mcp__blootrue__*` tools reach the agents.
 *
 * The server lists the account's widgets, returns each one's embed code and
 * install steps, says where a widget is live, finds a business on Google and
 * makes a Google reviews widget for it (create_widget), changes a widget's
 * look (configure_widget), and gives a link to make a widget on another
 * platform. It never returns review text for the model to rewrite.
 * @module dsh-blootrue
 */

import z from '@deepseek-ai/schemastery'
import { COPY } from './locales.js'

export const name = 'blootrue'
export const inject = ['mcpManager', 'systemPrompt']

// A fixed server name keeps tool names stable; a fixed credential key lets a
// reinstalled plugin reuse its saved grant.
export const SERVER_NAME = 'blootrue'
export const CREDENTIAL_KEY = 'mcp-client/blootrue'
export const PACKAGE_NAME = 'dsh-blootrue'
export const GUIDANCE = 'Tools named `mcp__blootrue__*` come from the BlooTrue plugin. In replies, call it the BlooTrue plugin, not MCP.'
  + ' Use them to list the user\'s review widgets (list_my_widgets), get a widget\'s embed code and install steps for the site builder or framework the project uses (get_embed_code), see where a widget is live (get_widget_status), find the user\'s business on Google and make a Google reviews widget for it (search_business, then create_widget with the place_id they confirm), change a widget\'s style, theme, colour or name (configure_widget), or get a link to make a widget on another platform (start_widget).'
  + ' Paste the embed code exactly as given, once per page. Never write, rewrite or summarise reviews, ratings or review counts, and never add review markup by hand: the widget shows them.'
  + ' If no `mcp__blootrue__*` tool appears in your tool list, BlooTrue is not connected yet; ask the user to connect it on the BlooTrue plugin page in Plugins.'

/**
 * BlooTrue endpoint and tool loading for the managed server entry.
 * `url` defaults to BlooTrue's hosted server; `toolLoading` `on-demand`
 * (default) keeps the tools out of each agent's list until it loads them.
 */
export const Config = z.object({
  url: z.string().default('https://api.blootrue.com/mcp'),
  toolLoading: z.union(['eager', 'on-demand']).default('on-demand'),
})

/**
 * Register the BlooTrue server, its guidance and, while the account registry
 * runs, its Plugins page account; all are withdrawn when the plugin unloads.
 * @param {any} ctx - Context carrying the MCP manager and system prompt.
 * @param {{ url: string, toolLoading: 'eager' | 'on-demand' }} config
 */
export function apply(ctx, config) {
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url: config.url,
    oauth: { credentialKey: CREDENTIAL_KEY },
    toolLoading: config.toolLoading,
  })
  ctx.systemPrompt.section({
    name: SERVER_NAME,
    order: ctx.systemPrompt.getSectionOrder('MCP_SERVERS'),
    text: GUIDANCE,
  })
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(() => scope.mcpAccounts.register({ server: SERVER_NAME, packageName: PACKAGE_NAME, copy: COPY }), 'blootrue: Plugins page account')
  })
}
