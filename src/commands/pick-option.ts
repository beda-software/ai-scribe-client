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

/** Asks the AI scribe which of `options` the text refers to. */
export function pickOption(
    service: Service,
    text: string,
    options: readonly PickOption[],
): Promise<RemoteDataResult<PickedOptions>> {
    return service<PickedOptions>({ method: 'POST', url: '/v3/pick-option', data: { text, options } });
}
