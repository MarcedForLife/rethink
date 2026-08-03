// Prints the appliances registered to the LG account, with the `modelName` that
// rethink keys its device classes on (see cloud/devices/*.ts). Requires a prior
// login via tools/lgcloud-monitor.ts, which writes oauth.json.

import { Client } from '@/bridge/thinqApi'
import { loadState } from '@/util/lgcloud/state'

async function run() {
    const state = loadState()
    if (!state) throw new Error('No oauth.json, run tools/lgcloud-monitor.ts first')

    const client = new Client({ countryCode: state.countryCode })
    await client.auth(state.refreshToken)

    for (const device of await client.listDevices()) {
        console.log([device.alias, device.modelName, `type=${device.deviceType}`, `online=${device.online}`].join('\t'))
    }
}

run()
