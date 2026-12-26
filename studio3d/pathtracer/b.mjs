import * as esbuild from 'esbuild';
await esbuild.build({ entryPoints: ['entry.js'], bundle: true, minify: true, format: 'iife', globalName: 'ZGPT', outfile: 'pathtracer.js', target: 'es2020', legalComments: 'inline',
  plugins: [{ name: 'three', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: process.cwd() + '/shim.js' })); b.onResolve({ filter: /xatlas-web/ }, () => ({ path: 'x', namespace: 'empty' })); b.onLoad({ filter: /.*/, namespace: 'empty' }, () => ({ contents: 'export default {}' })); } }] });
