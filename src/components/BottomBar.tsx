'use client'

export default function BottomBar() {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-16">
      <aside>
        <p className="font-bold">
          OlymPerps - Perpetual DEX on U2U Network
        </p>
        <p>Powered by SSID • Built with Next.js & DaisyUI</p>
        <p className="text-sm text-base-content/60">Copyright © 2025 - All rights reserved</p>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4">
          <a className="link link-hover">Docs</a>
          <a className="link link-hover">GitHub</a>
          <a className="link link-hover">Discord</a>
          <a className="link link-hover">Twitter</a>
        </div>
      </nav>
    </footer>
  )
}
