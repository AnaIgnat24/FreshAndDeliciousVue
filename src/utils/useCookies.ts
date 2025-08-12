export class RememberedCartItems {
    setCookie(cookieName: string, value: boolean, days?: number) {
      let expires = ''
      if (days) {
        const date = new Date()
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
        expires = '; expires=' + date.toUTCString()
      }
      const cookie = `${cookieName}=${encodeURIComponent(value)}${expires}; path=/`
      document.cookie = cookie
      console.log('cookie set:', cookie)
    }
  
    getCookie(cookieName: string): string | null {
      const cookies = document.cookie.split('; ')
      for (const cookie of cookies) {
        const [name, value] = cookie.split('=')
        if (name === cookieName) {
          return decodeURIComponent(value)
        }
      }
      return null
    }
  }