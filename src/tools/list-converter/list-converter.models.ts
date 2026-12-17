import { chain, isNull, reverse, trim, uniq } from 'lodash';
import type { ConvertOptions } from './list-converter.types';
import { byOrder } from '@/utils/array';

export { convert };

function whenever<T, R>(condition: boolean, fn: (value: T) => R) {
  return (value: T) =>
    condition ? fn(value) : value;
}

function convert(list: string, options: ConvertOptions): string {
  const lineBreak = options.keepLineBreaks ? '\n' : '';

  return chain(list)
    .thru(whenever(options.lowerCase, text => text.toLowerCase()))
    .split('\n')
    // Normalize before set-like or ordering operations so the visible items
    // are the same values that duplicate removal and sorting actually compare.
    .map(whenever(options.trimItems, trim))
    .without('')
    .thru(whenever(options.removeDuplicates, uniq))
    .thru(whenever(options.reverseList, reverse))
    .thru(whenever(!isNull(options.sortList), parts => parts.sort(byOrder({ order: options.sortList }))))
    .map(p => options.itemPrefix + p + options.itemSuffix)
    .join(options.separator + lineBreak)
    .thru(text => [options.listPrefix, text, options.listSuffix].join(lineBreak))
    .value();
}
