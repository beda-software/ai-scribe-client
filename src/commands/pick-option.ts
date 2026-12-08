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

/**
 * Asks the AI scribe which of `options` the text refers to.
 * With `multiple`, the reply may hold several values, in the order the text names them; otherwise zero or one.
 */
export function pickOption(
    service: Service,
    text: string,
    options: readonly PickOption[],
    multiple?: boolean,
): Promise<RemoteDataResult<PickedOptions>> {
    return service<PickedOptions>({ method: 'POST', url: '/v3/pick-option', data: { text, options, multiple } });
}
