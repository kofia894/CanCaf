import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'jasxwv4t',
    dataset: 'production'
  },
  deployment: {
    appId: 'so8bwjjqw2sqy0sqbf2ymxen',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  }
})
