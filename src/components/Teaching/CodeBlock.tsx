import { useState } from 'react'
import styles from './Teaching.module.css'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
}

export function CodeBlock({ code, language = 'javascript', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const highlightCode = (code: string, lang: string) => {
    let highlighted = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')

    if (lang === 'css') {
      highlighted = highlighted
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>')
        .replace(/([.#][\w-]+)(?=\s*\{)/g, '<span class="selector">$1</span>')
        .replace(/([\w-]+)(?=\s*:)/g, '<span class="property">$1</span>')
        .replace(/:\s*([^;{}]+)/g, ': <span class="value">$1</span>')
    } else {
      highlighted = highlighted
        .replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>')
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>')
        .replace(/\b(const|let|var|function|return|if|else|for|while|class|import|export|from|default|async|await)\b/g, '<span class="keyword">$1</span>')
        .replace(/(['"`])(.*?)\1/g, '<span class="string">$1$2$1</span>')
        .replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>')
        .replace(/(\w+)(?=\s*\()/g, '<span class="function">$1</span>')
    }

    return highlighted
  }

  return (
    <div className={styles.codeBlock}>
      <div className={styles.codeHeader}>
        <span className={styles.codeTitle}>{title || language}</span>
        <button className={styles.copyBtn} onClick={handleCopy}>
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <div className={styles.codeContent}>
        <pre dangerouslySetInnerHTML={{ __html: highlightCode(code, language) }} />
      </div>
    </div>
  )
}
