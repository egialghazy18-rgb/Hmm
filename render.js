// node render.js <part> <totalParts>   |   node render.js sheet
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),cp=require('child_process');
(async()=>{const br=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
const p=await br.newPage({viewport:{width:540,height:960},deviceScaleFactor:process.argv[2]==='sheet'?1:2});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.addInitScript(()=>window.__manual=1);await p.goto('file://'+path.join(__dirname,'scene.html'));await p.waitForTimeout(2000);
const ST=await p.evaluate(()=>window.__ST);
const shot=async t=>Buffer.from((await p.evaluate(t=>window.__draw(t,.92),t)).split(',')[1],'base64');
if(process.argv[2]==='sheet'){for(let i=0;i<ST.length-1;i++)fs.writeFileSync(`s${String(i).padStart(2,'0')}.jpg`,await shot(ST[i]+(ST[i+1]-ST[i])*.8));}
else{const k=+process.argv[2],n=+process.argv[3],N=Math.round(ST[ST.length-1]*30),a=Math.floor(N*k/n),b=Math.floor(N*(k+1)/n);
 const ff=cp.spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p',`part${String(k).padStart(2,'0')}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<b;i++){if(!ff.stdin.write(await shot(i/30)))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%100===0)console.log(i-a,'/',b-a)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));}
await br.close()})();
