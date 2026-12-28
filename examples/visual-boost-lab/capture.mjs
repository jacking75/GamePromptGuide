import {chromium} from 'playwright-core';
import {mkdir,writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {serve} from './serve.mjs';
const browserPath=process.env.CHROME_PATH||['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
if(!browserPath)throw Error('Set CHROME_PATH to installed Chrome/Chromium.');
const server=await serve();
let browser;
try{
 browser=await chromium.launch({executablePath:browserPath,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1370,height:650},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('404 (Not Found)'))errors.push(msg.text())});
 await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction(()=>window.ready);await mkdir('captures',{recursive:true});
 const ids=process.argv.length>2?process.argv.slice(2):await page.evaluate(()=>window.caseIds);
 const results=[];
 for(const id of ids){const r=await page.evaluate(id=>window.renderPair(id),id);results.push(r);await page.locator('#pair').screenshot({path:'captures/'+id+'.png',timeout:60000});console.log(id,r.changedPixels,r.meanAbsoluteRGBDifference.toFixed(2),r.glError);}
 const report={browser:browser.version(),three:'0.188.0',mode:'ANGLE SwiftShader software WebGL2, static screenshots; not runtime performance',width:640,height:360,results,errors};
 await writeFile('captures/verification.json',JSON.stringify(report,null,2)+'\n');
 if(errors.length||results.some(r=>r.glError!==0||r.changedPixels<300||r.nonBlackPixelsBoth<10000))throw Error(JSON.stringify(report));
}finally{await browser?.close();server.close();}
