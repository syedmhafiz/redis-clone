const NULL_BULK_STRING = "NULL";
const ITEM_LEN_MAX = 512 * 1024 * 1024; // 512MB
const READ_CACHE_MAX = 8 * 1024 // 8KB

// buffer = "*2\r\n$3\r\nget\r\n$7\r\nashwani\r\n";

class RESPParser {
    constructor(buffer) {
        this.buffer = buffer;
        this.offset = 0;
        this.readCache = '';
    }

    updateCache = async () => {
        // reading from buffer with the minimum cache size and the remaining buffer size, whichever is smaller
        const remainingBuffer = this.buffer.length - this.offset;
        const chunkSize = Math.min(READ_CACHE_MAX, remainingBuffer);
        this.readCache = this.buffer.slice(this.offset, this.offset + chunkSize).toString();
        this.offset += chunkSize;
    }

    cacheHasValidItem = async () => {
        for (let i = 0; i < this.readCache.length; i++) {
            if (this.readCache[i] === '\r' && this.readCache[i + 1] === '\n') {
                const item = this.readCache.slice(0, i);
                this.readCache = this.readCache.slice(i + 2); // remove the item and the \r\n from the cache
                return item;
            }
        }
        return null; // no valid item found in the cache
    }

    readNextItem = async () => {
        let item = '';

        while (true) {
            const validItem = await this.cacheHasValidItem();
            if (validItem) {
                item += validItem;
                break;
            }
            // first iteration, there won't be any cache, so we need to read from the buffer
            await this.updateCache();
        }
        return item;
    }

    readNewRequest = async () => {
        itemsArr = await this.readNextItem();
        const size = parseInt(itemsArr.slice(1), 10);

        req = [];
    }
}

export default RESPParser;
