import type { ThinkingLevel } from "@earendil-works/pi-agent-core";
import { getSupportedThinkingLevels } from "@earendil-works/pi-ai/compat";
import {
	getSettingsListTheme,
	type ExtensionAPI,
} from "@earendil-works/pi-coding-agent";
import {
	Container,
	type SettingItem,
	SettingsList,
	Text,
} from "@earendil-works/pi-tui";

export default function thinkingExtension(pi: ExtensionAPI) {
	pi.registerCommand("thinking", {
		description: "Change the thinking level",
		handler: async (_args, ctx) => {
			if (ctx.mode !== "tui") {
				ctx.ui.notify("/thinking requires TUI mode", "error");
				return;
			}

			const thinkingLevels: ThinkingLevel[] = ctx.model
				? getSupportedThinkingLevels(ctx.model)
				: ["off"];

			await ctx.ui.custom((_tui, theme, _keybindings, done) => {
				const items: SettingItem[] = [
					{
						id: "thinking-level",
						label: "Thinking level",
						currentValue: pi.getThinkingLevel(),
						values: thinkingLevels,
					},
				];

				const container = new Container();
				container.addChild(
					new Text(theme.fg("accent", theme.bold("Thinking Settings")), 1, 1),
				);

				const settings = new SettingsList(
					items,
					3,
					getSettingsListTheme(),
					(_id, value) => {
						pi.setThinkingLevel(value as ThinkingLevel);
						const applied = pi.getThinkingLevel();
						if (applied !== value) {
							ctx.ui.notify(
								`Thinking level was limited to ${applied} by the current model`,
								"warning",
							);
						}
					},
					() => done(undefined),
				);
				container.addChild(settings);

				return {
					render: (width: number) => container.render(width),
					invalidate: () => container.invalidate(),
					handleInput: (data: string) => settings.handleInput?.(data),
				};
			});
		},
	});
}
