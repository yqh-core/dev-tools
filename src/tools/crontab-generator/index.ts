import { Alarm } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.crontab-generator.title'),
  path: '/crontab-generator',
  description: translate('tools.crontab-generator.description'),
  keywords: [
    'crontab',
    'generator',
    'cronjob',
    'cron',
    'schedule',
    'parse',
    'expression',
    'month',
    'weekday',
    'timezone',
    'five-field unix cron',
    'macro',
    'alias',
    'day',
    'minute',
  ],
  component: () => import('./crontab-generator.vue'),
  icon: Alarm,
});
