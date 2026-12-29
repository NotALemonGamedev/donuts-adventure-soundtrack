namespace audio {
    //%jres
    export const theadventurebegins = hex``
    //%jres
    export const stageclear = hex``
    //%jres
    export const grassyhills = hex``
    //%jres
    export const drearyskies = hex``
    //%jres
    export const freezingwinds = hex``
    //%jres
    export const scorchedsands = hex``
    //%jres
    export const meltdown = hex``
    //%jres
    export const attack = hex``
    //%jres
    export const _1800degreesc = hex``
}

//%promise
//%shim=AudioContextManager::playBufferAsync
function PlaySong(Song: Buffer) {}

//%shim=AudioContextManager::stopAll
function StopSong(): void { return }