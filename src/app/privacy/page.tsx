export const metadata = {
  title: "Privacy Policy | Claude Artifacts",
  description:
    "How the Claude Artifacts Gallery and Fate Hardin's personal automation apps handle your data.",
};

const linkClass =
  "underline underline-offset-2 hover:text-neutral-900 dark:hover:text-white";

export default function PrivacyPage() {
  return (
    <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
      <h1 className="font-display text-5xl tracking-wider mb-1">
        Privacy Policy
      </h1>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8">
        Last updated: November 26, 2026
      </p>

      <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <p>
          This policy covers two things: (1) the Claude Artifacts Gallery
          website, and (2) Fate Hardin&apos;s personal automation apps that use
          Google sign-in. The operator of both is Fate Hardin. You can reach me
          at{" "}
          <a className={linkClass} href="mailto:laf8hardin@gmail.com">
            laf8hardin@gmail.com
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white pt-4">
          1. Claude Artifacts Gallery
        </h2>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          What we collect
        </h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Account information.</strong> When you sign up with an
            email address and password, we store your email address (passwords
            are handled by our authentication provider, Supabase Auth). When
            you sign in with GitHub, we store your GitHub username and avatar
            image URL. Your profile also has a display username.
          </li>
          <li>
            <strong>Content you create.</strong> Artifacts you upload (the
            file, title, description, tags, and whether it is public and shows
            your name), comments you post, and the artifacts you like.
          </li>
          <li>
            <strong>Access tokens.</strong> If you create a personal access
            token for MCP or API access, we store its name, a short prefix, a
            hash of the token (never the token itself), and when it was
            created, last used, and expires. If you connect an MCP client such
            as Claude through OAuth, we store short-lived, single-use
            authorization codes tied to your account.
          </li>
          <li>
            <strong>Rate-limiting data.</strong> To prevent abuse we keep a
            counter per key, where the key is your user ID (when you are signed
            in) or your IP address (for anonymous requests to the MCP
            endpoint), along with a count and a time window. Nothing else about
            the request is stored in this table.
          </li>
        </ul>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Why we use it
        </h3>
        <p>
          To sign you in, show and attribute your uploads, run likes and
          comments, let MCP clients act on your behalf, and prevent abuse.
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Content screening
        </h3>
        <p>
          Before an artifact can be made public, its title, description, and
          the first 50,000 characters of its content are sent to
          OpenAI&apos;s moderation service to check for harmful material. This
          is the only third-party service that receives your content. If the
          check flags the artifact or cannot run, the artifact stays private.
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Where it is stored
        </h3>
        <p>
          The site is hosted on Vercel, and account data and uploads are stored
          in Supabase. These providers process data on our behalf and may keep
          standard server logs.
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          No selling, ads, or tracking
        </h3>
        <p>
          We do not sell your data, show ads, or use third-party analytics or
          tracking tools.
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Cookies
        </h3>
        <p>
          We use only the cookies needed to keep you signed in (Supabase
          authentication session cookies). We do not use advertising or
          analytics cookies.
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Public content
        </h3>
        <p>
          Artifacts you mark public, your username, and your comments on
          public artifacts may be visible to other people. You can choose to
          hide your name on an artifact when you upload or edit it. Private
          artifacts are visible only to you.
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Deleting your data
        </h3>
        <p>
          You can delete your own artifacts, comments, likes, and personal
          access tokens on the site. To delete your account and all associated
          data, email{" "}
          <a className={linkClass} href="mailto:laf8hardin@gmail.com">
            laf8hardin@gmail.com
          </a>
          .
        </p>

        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white pt-2">
          Retention
        </h3>
        <p>We keep your data for as long as your account exists.</p>

        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white pt-4">
          2. Fate&apos;s personal automation apps (Google sign-in)
        </h2>
        <p>
          The Google OAuth app, shown on Google&apos;s consent screen as
          &ldquo;Email mcp&rdquo;, is used only by Fate Hardin, on his own
          Google accounts, for his own automations: uploading and managing
          videos on his YouTube channel, and working with his own Gmail. It is
          not offered to the public.
        </p>
        <p>
          Google tokens are stored only on Fate&apos;s home server. They are
          never shared or sold, and they are used only to perform the actions
          he requests.
        </p>
        <p>
          The use and transfer of information received from Google APIs will
          adhere to the{" "}
          <a
            className={linkClass}
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
        <p>
          You can revoke access at any time at{" "}
          <a
            className={linkClass}
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://myaccount.google.com/permissions
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white pt-4">
          Changes
        </h2>
        <p>
          If this policy changes, the updated version will be posted on this
          page with a new date.
        </p>

        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white pt-4">
          Contact
        </h2>
        <p>
          Questions or requests:{" "}
          <a className={linkClass} href="mailto:laf8hardin@gmail.com">
            laf8hardin@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
