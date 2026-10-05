import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-mark: printer: blockquote', (t) => {
    t.noTransform('blockquote');
    t.end();
});

test('happy-mark: printer: blockquote-nested', (t) => {
    t.noTransform('blockquote-nested');
    t.end();
});

test('happy-mark: printer: blockquote-ol', (t) => {
    t.noTransform('blockquote-ol');
    t.end();
});

test('happy-mark: printer: blockquote-code', (t) => {
    t.noTransform('blockquote-code');
    t.end();
});

test('happy-mark: printer: blockquote-heading', (t) => {
    t.noTransform('blockquote-heading');
    t.end();
});

test('happy-mark: printer: blockquote-nested-list', (t) => {
    t.transform('blockquote-nested-list');
    t.end();
});

test('happy-mark: printer: blockquote-nested-code', (t) => {
    t.transform('blockquote-nested-code');
    t.end();
});

test('happy-mark: printer: blockquote-after-paragraph', (t) => {
    t.noTransform('blockquote-after-paragraph');
    t.end();
});

test('happy-mark: printer: blockquote-after-heading', (t) => {
    t.noTransform('blockquote-after-heading');
    t.end();
});

test('happy-mark: printer: blockquote-table', (t) => {
    t.transform('blockquote-table');
    t.end();
});

test('happy-mark: printer: blockquote-multiple', (t) => {
    t.noTransform('blockquote-multiple');
    t.end();
});

test('happy-mark: printer: blockquote-multiple-bold', (t) => {
    t.noTransform('blockquote-multiple-bold');
    t.end();
});

test('happy-mark: printer: blockquote-list', (t) => {
    t.noTransform('blockquote-list');
    t.end();
});
