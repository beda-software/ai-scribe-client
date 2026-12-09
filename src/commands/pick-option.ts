import type { RemoteDataResult } from '@beda.software/remote-data';

import type { LlmStats, Service } from '../types.js';

export interface PickOption {
    label: string;
    value: string;
}

export interface PickedOptions {
    values: string[];
    llmStats: LlmStats[];
}

export interface PickOptionSettings {
    /** The reply may hold several values, in the order the text names them; otherwise zero or one. */
    multiple?: boolean;
    /** The verb the user asked for, in base form (`resolve`, `open`), 1–40 characters. */
    action?: string;
}

/** Asks the AI scribe which of `options` the text refers to. */
export function pickOption(
    service: Service,
    text: string,
    options: readonly PickOption[],
    { multiple, action }: PickOptionSettings = {},
): Promise<RemoteDataResult<PickedOptions>> {
    return service<PickedOptions>({
        method: 'POST',
        url: '/v3/pick-option',
        data: { text, options, multiple, action },
    });
}
