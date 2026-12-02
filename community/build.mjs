import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {copyFile,mkdir} from 'node:fs/promises';
import {build} from 'esbuild';
const require=createRequire(import.meta.url);
for(const [entry,name] of [[fileURLToPath(new URL('chain.js',import.meta.url)),'chain'],[require.resolve('@mlc-ai/web-llm'),'inference']]){
 const out=new URL('../docs/community-lib/'+name+'.js',import.meta.url);
 await build({entryPoints:[entry],outfile:fileURLToPath(out),format:'esm',bundle:true,platform:'browser',minify:true,legalComments:'eof',define:{'process.env.NODE_ENV':'"production"'}});
 await mkdir(new URL('../site/community-lib/',import.meta.url),{recursive:true});
 await copyFile(out,new URL('../site/community-lib/'+name+'.js',import.meta.url));
}
