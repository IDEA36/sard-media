set -e
cd /home/claude/w7e
python3 mktl.py > /dev/null
python3 bed.py
T=$(python3 -c "import json;print(json.load(open('tl.json'))['total'])")
H=$(python3 -c "print(round($T/2,2))")
python3 rend.py 0 $H pa > pa.log 2>&1 &
python3 rend.py $H $T pb > pb.log 2>&1 &
wait
printf "file 'pa.mp4'\nfile 'pb.mp4'\n" > cat.txt
ffmpeg -v error -y -f concat -safe 0 -i cat.txt -c copy vid.mp4
ffmpeg -v error -y -i vid.mp4 -i voice.wav -i music.wav -i sfx.wav -filter_complex "[1]volume=1.0[v];[2]volume=0.07[m];[3]volume=0.5[s];[v][m][s]amix=inputs=3:normalize=0,loudnorm=I=-15:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -shortest final_tmp.mp4
mv final_tmp.mp4 final.mp4; ls -la final.mp4
