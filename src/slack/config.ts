/**
 * Name of the one Slack channel whose members administer the agents.
 *
 * Reconcile resolves it to a channel id and stores that
 * (`SystemConfigKeys.ADMIN_CHANNEL_ID`); everything downstream compares against
 * the id, so a Slack rename, which keeps a channel's id, does not move the
 * admin. What moves it is this name matching a *different* channel: change it
 * only together with the channel it is meant to name.
 */
export const ADMIN_CHANNEL_NAME = "da-agents-admin";
