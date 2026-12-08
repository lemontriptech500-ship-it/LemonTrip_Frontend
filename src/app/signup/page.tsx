import { redirect } from 'next/navigation'

/**
 * The standalone signup page is retired. Old links and bookmarks land on the
 * home page with the sign-in / sign-up pop-up open (see AuthModalLauncher).
 */
export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>
}) {
  const { callbackUrl } = await searchParams
  const target = Array.isArray(callbackUrl) ? callbackUrl[0] : callbackUrl
  const params = new URLSearchParams({ auth: 'signup' })
  if (target?.startsWith('/') && !target.startsWith('//')) params.set('callbackUrl', target)
  redirect(`/?${params.toString()}`)
}