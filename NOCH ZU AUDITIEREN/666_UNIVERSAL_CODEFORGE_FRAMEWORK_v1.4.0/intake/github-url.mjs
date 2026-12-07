export function parseGitHubRepositoryUrl(input) {
  const raw=String(input||'').trim();
  let owner='', repo='';
  const ssh=raw.match(/^git@github\.com:([^/]+)\/([^/]+?)(?:\.git)?$/i);
  if (ssh) { owner=ssh[1]; repo=ssh[2]; }
  else {
    let u;
    try { u=new URL(raw); } catch { throw new Error('invalid GitHub repository URL'); }
    if (u.hostname.toLowerCase()!=='github.com') throw new Error('only github.com repository URLs are accepted');
    const parts=u.pathname.replace(/^\/+|\/+$/g,'').split('/');
    if (parts.length<2 || !parts[0] || !parts[1]) throw new Error('GitHub URL must contain owner/repository');
    owner=parts[0]; repo=parts[1].replace(/\.git$/i,'');
  }
  if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) throw new Error('invalid GitHub owner/repository');
  return {
    owner, repo,
    fullName:`${owner}/${repo}`,
    httpsUrl:`https://github.com/${owner}/${repo}.git`,
    browserUrl:`https://github.com/${owner}/${repo}`
  };
}
