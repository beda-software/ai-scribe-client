import { describe, expect, it } from 'vite-plus/test';
import { success } from '@beda.software/remote-data';
import type { AxiosRequestConfig } from 'axios';

import type { Service } from '../types.js';
import { pickOption } from './pick-option.js';

describe('pickOption', () => {
    it.each([
        { multiple: undefined, sent: {} },
        { multiple: true, sent: { multiple: true } },
    ])(
        'posts the text, options and multiple=$multiple to v3 and returns the reply as given',
        async ({ multiple, sent }) => {
            const requests: AxiosRequestConfig[] = [];
            const text = 'the second one';
            const options = [
                { label: 'Morning visit', value: 'slot-1' },
                { label: 'Afternoon visit', value: 'slot-2' },
            ];
            const reply = {
                values: ['slot-2'],
                llmStats: [{ durationSeconds: 0.3, modelId: 'pick', usage: { inputTokens: 120 } }],
            };
            const service = (async (config: AxiosRequestConfig) => {
                requests.push(config);
                return success(reply);
            }) as Service;

            const response = await pickOption(service, text, options, multiple);
            expect(response).toEqual(success(reply));
            expect(requests).toEqual([{ method: 'POST', url: '/v3/pick-option', data: { text, options, ...sent } }]);
        },
    );
});
