# One-time GitHub setup (do this once)

SSH is already set up on this machine. You only need to **add this public key to your GitHub account**:

## Step 1: Copy this key (the whole line)

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIM0spBwcb2IGQVpAZRYL+uXEkvfmMfWWLFHruJkwvK2+ negi27921010@github
```

## Step 2: Add it on GitHub

1. Open **https://github.com/settings/keys**
2. Click **"New SSH key"**
3. **Title:** e.g. `My Mac` or `Cursor`
4. **Key:** paste the line above
5. Click **"Add SSH key"**

## Step 3: Push

In terminal:

```bash
cd "/Users/admin/Desktop/Business Workflows/guess-game-react"
git push -u origin main
```

No password or token needed after the key is added.
