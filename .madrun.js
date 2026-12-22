import {run, cutEnv} from 'madrun';

const env = {
    PUTOUT_INSTRUMENT: 1,
};

export default {
    'test': () => [env, `putout-test 'test/*.js' '{lib,bin}/**/*.spec.js'`],
    'coverage': async () => [env, `c8 ${await cutEnv('test')}`],
    'report': () => 'c8 report --reporter=lcov',
    'lint': () => 'putout .',
    'fix:lint': () => run('lint', '--fix'),
    'postfix:lint': () => 'redlint fix',
    'watcher': () => 'nodemon -w test -w lib --exec',
    'watch:test': () => run('watcher', 'npm test'),
    'watch:lint': async () => await run('watcher', `'npm run lint'`),
    'watch:tape': () => 'nodemon -w test -w lib --exec tape',
    'watch:coverage:base': () => run('watcher', 'nyc npm test'),
    'watch:coverage:tape': () => run('watcher', 'nyc tape'),
    'watch:coverage': () => run('watch:coverage:base'),
};
