export class MemoryCookieStore {
  idx = {}
}

export class CookieJar {
  getCookiesSync() {
    return []
  }

  async setCookie() {}
}

export const Cookie = {
  fromJSON: () => null,
}
