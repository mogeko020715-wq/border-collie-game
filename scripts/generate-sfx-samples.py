from pathlib import Path
import math
import shutil
import subprocess
import sys
import wave

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / 'docs' / 'audio' / 'sources'
OUTPUT = ROOT / 'docs' / 'audio' / 'sfx'
SR = 44100


def load(source, semitones=0):
    filters = []
    if semitones:
        filters = [f'asetrate={SR * 2 ** (semitones / 12):.8f}', f'aresample={SR}']
    command = ['ffmpeg', '-v', 'error', '-i', str(SOURCES / source)]
    if filters:
        command += ['-af', ','.join(filters)]
    raw = subprocess.check_output(command + [
        '-f', 'f32le', '-ac', '2', '-ar', str(SR), 'pipe:1',
    ])
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64).copy()


def cut(audio, start, duration, fade_in=.015, fade_out=.08):
    begin = round(start * SR)
    result = audio[begin:begin + round(duration * SR)].copy()
    t = np.arange(len(result)) / SR
    envelope = np.minimum(t / fade_in, 1) * np.minimum(np.maximum(duration - t, 0) / fade_out, 1)
    return result * envelope[:, None]


def blank(duration):
    return np.zeros((round(duration * SR), 2), dtype=np.float64)


def add(track, audio, start=0, gain=1, pan=0):
    offset = round(start * SR)
    count = min(len(audio), len(track) - offset)
    if count <= 0:
        return
    angle = (pan + 1) * math.pi / 4
    track[offset:offset + count, 0] += audio[:count, 0] * math.cos(angle) * gain
    track[offset:offset + count, 1] += audio[:count, 1] * math.sin(angle) * gain


def piano(note):
    return load('vsco-upright-cs4.wav', note - 61)


def make_sound(sound_id):
    if sound_id == 'ui-choice':
        track = blank(.14)
        add(track, load('kenney-click-001.ogg'), gain=.7)
    elif sound_id == 'story-page':
        track = blank(.6)
        add(track, load('clatterkit-book-page-turn.mp3'), gain=.7, pan=-.08)
    elif sound_id == 'save-success':
        track = blank(.55)
        add(track, load('kenney-confirmation-002.ogg'), gain=.65)
    elif sound_id == 'goal-complete':
        track = blank(.95)
        for start, note, pan in [(0, 74, -.18), (.17, 78, 0), (.36, 81, .18)]:
            add(track, piano(note), start=start, gain=.43, pan=pan)
    elif sound_id == 'keepsake-unlock':
        track = blank(1.35)
        for start, note, pan in [(0, 69, -.25), (.19, 74, -.05), (.4, 78, .15), (.67, 81, .25)]:
            add(track, piano(note), start=start, gain=.38, pan=pan)
    elif sound_id == 'personality-reveal':
        track = blank(1.1)
        for start, note, pan in [(0, 66, -.2), (.23, 69, .12), (.5, 74, .25)]:
            add(track, piano(note), start=start, gain=.42, pan=pan)
    elif sound_id == 'achievement-unlock':
        track = blank(1.55)
        for start, note, pan in [(0, 62, -.2), (.2, 69, .15), (.45, 74, -.05), (.78, 78, .2)]:
            add(track, piano(note), start=start, gain=.43, pan=pan)
        add(track, piano(69), start=.8, gain=.2, pan=-.25)
    elif sound_id == 'ending-chime':
        track = blank(2.3)
        for start, note, pan in [(0, 62, -.2), (.24, 69, .15), (.52, 71, -.1), (.86, 78, .18), (1.2, 76, -.08), (1.55, 74, .1)]:
            add(track, piano(note), start=start, gain=.4, pan=pan)
        add(track, piano(57), start=.3, gain=.18, pan=-.2)
    elif sound_id == 'tug-pull':
        track = blank(.38)
        add(track, cut(load('clatterkit-clothing-rustle.mp3'), .04, .38), gain=.65, pan=-.2)
    elif sound_id == 'tug-release':
        track = blank(.44)
        add(track, cut(load('clatterkit-clothing-rustle.mp3'), .45, .44, .03, .13), gain=.55, pan=.2)
    elif sound_id == 'name-wait-paws':
        track = blank(.85)
        add(track, cut(load('trymyname1-dog-paws.mp3'), 3.05, .85, .03, .13), gain=.85)
    elif sound_id == 'toy-squeak':
        track = blank(.55)
        add(track, load('bart-squeak-toy-2.wav'), gain=.55)
    elif sound_id == 'owner-pat':
        track = blank(.85)
        add(track, cut(load('clatterkit-clothing-rustle.mp3'), .1, .4, .04, .12), gain=.48, pan=-.3)
        add(track, cut(load('clatterkit-clothing-rustle.mp3'), .5, .4, .04, .12), start=.4, gain=.45, pan=.3)
    elif sound_id == 'cat-toy-place':
        track = blank(.5)
        add(track, cut(load('clatterkit-clothing-rustle.mp3'), .08, .34, .025, .1), gain=.5, pan=-.25)
        add(track, load('kenney-drop-001.ogg'), start=.21, gain=.25, pan=.2)
    else:
        raise ValueError(sound_id)
    return track


SOUNDS = [
    ('ui-choice', '轻木扣 · 普通剧情选项', .08),
    ('story-page', '真实翻书 · 下一段故事', .07),
    ('save-success', '双音确认 · 手动保存／读取成功', .08),
    ('goal-complete', '钢琴三音 · 成长小目标完成', .09),
    ('keepsake-unlock', '钢琴短句 · 新回忆物', .085),
    ('personality-reveal', '钢琴揭示 · 新性格标签', .085),
    ('achievement-unlock', '钢琴和弦 · 新阶段成就', .09),
    ('ending-chime', '钢琴收束 · 成年结局', .085),
    ('tug-pull', '真实布料 · 拉一下', .075),
    ('tug-release', '真实布料 · 松一点', .07),
    ('name-wait-paws', '真实狗爪 · 等名字后起身', .075),
    ('toy-squeak', '真实玩具 · 会响的绿恐龙', .07),
    ('owner-pat', '真实布料 · 抚摸回应', .065),
    ('cat-toy-place', '布料与轻放 · 猫咪靠近互动', .065),
]


def write_wav(path, audio):
    pcm = (np.clip(audio, -1, 1) * 32767).astype('<i2')
    with wave.open(str(path), 'wb') as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(SR)
        output.writeframes(pcm.tobytes())


def main():
    if not shutil.which('ffmpeg'):
        raise RuntimeError('ffmpeg is required')
    OUTPUT.mkdir(parents=True, exist_ok=True)
    requested = set(sys.argv[1:])
    for sound_id, title, target_rms in SOUNDS:
        if requested and sound_id not in requested:
            continue
        audio = make_sound(sound_id)
        rms = math.sqrt(float(np.mean(audio ** 2)))
        peak = float(np.max(np.abs(audio)))
        audio *= min(target_rms / max(rms, 1e-9), .72 / max(peak, 1e-9))
        wav_path = OUTPUT / f'{sound_id}.wav'
        write_wav(wav_path, audio)
        subprocess.run([
            'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', str(wav_path),
            '-c:a', 'libmp3lame', '-q:a', '4', '-metadata', f'title={title}',
            '-metadata', 'album=边牧成长计划 · 录音采样音效', str(OUTPUT / f'{sound_id}.mp3'),
        ], check=True)
        print(f'{sound_id}: {len(audio) / SR:.3f}s, peak={np.max(np.abs(audio)):.3f}')


if __name__ == '__main__':
    main()
