// Everything under /zh is Chinese: say so, so screen readers and search engines read it in the right
// language. On genesiscare.com.my and maidsinmalaysia.com the root layout already writes <html lang="zh-Hans"> for
// these addresses (ZH_PATH_SITES in src/lib/zh-urls.ts); this wrapper also covers any other site's /zh/ address.
export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="zh-Hans" className="contents">
      {children}
    </div>
  );
}
