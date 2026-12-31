import { useEffect, useState } from 'react';
import SectionLabel from './SectionLabel';
import './GitHubStats.css';

const GITHUB_USER = 'Kalyan630';

const GitHubStats = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    const loadGitHub = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=3`,
            { signal: controller.signal }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed');
        }

        const profileData = await profileRes.json();
        const reposData = await reposRes.json();

        setProfile(profileData);
        setRepos(Array.isArray(reposData) ? reposData : []);
        setStatus('ready');
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStatus('error');
        }
      }
    };

    loadGitHub();
    return () => controller.abort();
  }, []);

  if (status === 'error') {
    return null;
  }

  return (
    <section id="github" className="section-pad">
      <div className="container">
        <SectionLabel left="LIVE / GITHUB" right={`@${GITHUB_USER}`} />

        <div className="gh-card">
          <div className="gh-top">
            <div>
              <h2 className="gh-heading">GITHUB ACTIVITY.</h2>
              <p className="gh-sub">
                Live data pulled directly from GitHub&apos;s public API.
              </p>
            </div>

            {status === 'ready' && profile && (
              <div className="gh-stats-row">
                <div className="gh-stat">
                  <strong>{profile.public_repos}</strong>
                  <span>PUBLIC REPOS</span>
                </div>
                <div className="gh-stat">
                  <strong>{profile.followers}</strong>
                  <span>FOLLOWERS</span>
                </div>
              </div>
            )}
          </div>

          {status === 'loading' ? (
            <p className="gh-loading">Loading latest repos...</p>
          ) : (
            <div className="gh-repos-grid">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="gh-repo-tile"
                >
                  <div className="gh-repo-head">
                    <strong>{repo.name}</strong>
                    <span>↗</span>
                  </div>
                  <p>{repo.description || 'Project repository on GitHub.'}</p>
                  <div className="gh-repo-meta">
                    <span>{repo.language || 'Code'}</span>
                    <span>
                      Updated{' '}
                      {new Date(repo.updated_at).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          <div className="gh-footer">
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              View full GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubStats;