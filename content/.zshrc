# ~/.zshrc — terminal portfolio sample
# placeholder: replace with the real one when ready

# ─── Path ────────────────────────────────────────────────
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/bin:$PATH"
export EDITOR="nvim"
export PAGER="less"

# ─── Shell ───────────────────────────────────────────────
setopt AUTO_CD
setopt HIST_IGNORE_DUPS
setopt SHARE_HISTORY
HISTSIZE=10000
SAVEHIST=10000

# ─── Aliases ─────────────────────────────────────────────
alias ll="ls -la"
alias gs="git status -sb"
alias gp="git push"
alias gco="git checkout"
alias k="kubectl"
alias dc="docker compose"

# ─── Prompt ──────────────────────────────────────────────
# Powerlevel10k handles this. See ~/.p10k.zsh.
[[ -f ~/.p10k.zsh ]] && source ~/.p10k.zsh

# ─── End ─────────────────────────────────────────────────
