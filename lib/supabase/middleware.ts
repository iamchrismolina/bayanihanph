import { locales } from "@/app/[lang]/dictionaries"
import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { hasEnvVars } from "../utils"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // If the env vars are not set, skip middleware check. You can remove this
  // once you setup the project.
  if (!hasEnvVars) {
    return supabaseResponse
  }

  // With Fluid compute, don't put this client in a global environment
  // variable. Always create a new one on each request.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Do not run code between createServerClient and
  // supabase.auth.getClaims(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  // IMPORTANT: If you remove getClaims() and you use server-side rendering
  // with the Supabase client, your users may be randomly logged out.
  const { data } = await supabase.auth.getClaims()
  const user = data?.claims

  // outside
  const { pathname } = request.nextUrl
  const pathnameLocale = pathname.split("/")[1]

  // ----------------------
  // CASE 0: Invalid locale → redirect to default locale with same path
  // ----------------------
  if (pathnameLocale && !locales.includes(pathnameLocale)) {
    const url = request.nextUrl.clone()
    const restOfPath = pathname.split("/").slice(2).join("/")
    url.pathname = `/ceb-PH${restOfPath ? `/${restOfPath}` : ""}`
    return NextResponse.redirect(url)
  }

  const currentLocale = locales.includes(pathnameLocale)
    ? pathnameLocale
    : "ceb-PH"

  // ----------------------
  // CASE 1: Root "/" → redirect to "/en"
  // ----------------------
  if (pathname === "/") {
    const url = request.nextUrl.clone()
    url.pathname = "/ceb-PH"
    return NextResponse.redirect(url)
  }

  // ----------------------
  // CASE 2: Normalize auth routes
  // ----------------------
  if (
    pathname === `/${currentLocale}/auth` ||
    pathname === `/${currentLocale}/login`
  ) {
    const url = request.nextUrl.clone()
    url.pathname = `/${currentLocale}/auth/login`
    return NextResponse.redirect(url)
  }

  // ----------------------
  // CASE 3: User IS authenticated
  // ----------------------
  if (user) {
    const authPages = [
      `/${currentLocale}`,
      `/${currentLocale}/auth/login`,
      `/${currentLocale}/auth/signup`,
      `/${currentLocale}/auth`,
    ]

    const shouldRedirect = authPages.some(
      (page) => pathname === page || pathname.startsWith(`${page}/`)
    )
    const targetPath = `/${currentLocale}/shelters`

    // Only redirect if not already on target path
    if (shouldRedirect && pathname !== targetPath) {
      const url = request.nextUrl.clone()
      url.pathname = targetPath
      return NextResponse.redirect(url)
    }
  }

  // ----------------------
  // CASE 4: User NOT authenticated
  // ----------------------
  if (!user) {
    const isAuthRoute = pathname.startsWith(`/${currentLocale}/auth`)

    if (pathname !== `/${currentLocale}` && !isAuthRoute) {
      const url = request.nextUrl.clone()
      url.pathname = `/${currentLocale}/auth/login`
      return NextResponse.redirect(url)
    }
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is.
  // If you're creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the myNewResponse object to fit your needs, but avoid changing
  //    the cookies!
  // 4. Finally:
  //    return myNewResponse
  // If this is not done, you may be causing the browser and server to go out
  // of sync and terminate the user's session prematurely!

  return supabaseResponse
}
