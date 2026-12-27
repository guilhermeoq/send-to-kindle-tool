import { ref } from "vue";

const currentLang = ref(
  localStorage.getItem("s2k_lang") ||
    (typeof navigator !== "undefined" &&
    navigator.language &&
    navigator.language.toLowerCase().startsWith("pt")
      ? "pt"
      : "en"),
);

const messages = {
  pt: {
    nav: {
      brand: "Send to Kindle Fixer",
      tagline: "Corretor de EPUB",
      sendToKindle: "Amazon Send to Kindle",
      github: "GitHub",
      toggleTheme: "Alternar tema claro/escuro",
      themePaper: "Claro",
      themeNight: "Escuro",
      switchLang: "Mudar para Inglês (EN)",
    },
    hero: {
      badge: "Corretor de EPUB • 100% no navegador",
      titlePrefix: "Seus e-books no ",
      titleHighlight: "Kindle",
      titleSuffix: "sem caracteres quebrados.",
      subtitle:
        "Corrija na hora problemas de codificação UTF-8, acentos e aspas desconfiguradas (como â€œ), links inválidos e metadados que fazem a Amazon recusar seus arquivos EPUB.",
      specimenLabel: "Exemplo de correção",
      specimenBefore: "Antes",
      specimenAfter: "Depois",
      specimenQuoteBroken: "â€œLer Ã© viajar sem sair da poltrona â€” disse ela.â€",
      specimenQuoteFixed: "“Ler é viajar sem sair da poltrona — disse ela.”",
      plateHeading: "Enviar EPUBs",
      dropTitle: "Arraste seus arquivos .epub para cá",
      dropSubtitle: "ou clique para selecionar no seu computador",
      dropActive: "Solte os arquivos para começar",
      multipleHint: "Aceita vários arquivos .epub de uma vez",
      privacyBadge: "Tudo roda no seu navegador — nenhum arquivo sai do seu dispositivo",
      selectFilesBtn: "Selecionar arquivos .epub",
    },
    process: {
      title: "Arquivos processados",
      processingAll: "Processando arquivos...",
      processingItem: "Processando...",
      doneAll: "Todos os arquivos foram processados com sucesso.",
      downloadAll: "Baixar todos (.zip)",
      clearAll: "Limpar lista",
      preparingZip: "Compactando .zip...",
      fixedTitle: "Corrigido",
      repackedTitle: "Reempacotado (sem erros)",
      errorTitle: "Erro ao processar",
      fixesApplied: "correção(ões) aplicada(s)",
      noErrorsDetected:
        "Nenhum erro conhecido foi encontrado. O arquivo foi reempacotado com segurança e já está pronto para baixar.",
      sysError:
        "Não foi possível ler ou reconstruir este EPUB. O arquivo pode estar corrompido ou protegido por DRM.",
      downloadSingle: "Baixar EPUB",
      removeFile: "Remover arquivo",
      showDetails: "Ver detalhes das correções",
      hideDetails: "Ocultar detalhes",
      recheckTip:
        "Pronto! Agora envie o arquivo pelo Send to Kindle da Amazon.",
    },
    langModal: {
      title: "Selecione o idioma do e-book",
      close: "Fechar",
      desc: 'O arquivo "{filename}" não tem um idioma definido ou o idioma atual ({lang}) não é aceito pelo Kindle. Escolha o idioma correto:',
      commonLangs: "Idiomas comuns:",
      customLabel:
        "Ou digite o código de idioma RFC 5646 (ex: pt-BR, pt, en, es):",
      confirm: "Confirmar e continuar",
      fallback: "Usar padrão (Inglês - en)",
      langs: {
        "pt-BR": "Português do Brasil (pt-BR)",
        pt: "Português (pt)",
        en: "Inglês (en)",
        es: "Espanhol (es)",
        fr: "Francês (fr)",
        de: "Alemão (de)",
        it: "Italiano (it)",
      },
    },
    fixes: {
      badge: "Diagnóstico e correção",
      title: "O que esta ferramenta corrige?",
      subtitle:
        "Os erros mais comuns que impedem o envio ou bagunçam o texto no Send to Kindle.",
      issue1Title: "Codificação UTF-8 ausente",
      issue1Desc:
        "Muitos editores de e-book omitem a declaração UTF-8 no XML. Sem ela, o Kindle interpreta o texto como ISO-8859-1 e exibe caracteres quebrados como â€œ, Ã£ e Ã©.",
      issue2Title: "Links de âncora no body (#bodyID)",
      issue2Desc:
        "Quando o sumário aponta para uma âncora diretamente na tag <body>, o conversor da Amazon falha e recusa o envio do livro.",
      issue3Title: "Idioma ausente ou não suportado",
      issue3Desc:
        "O Send to Kindle exige uma tag de idioma válida nos metadados OPF. A ferramenta identifica quando ela falta ou é inválida e permite corrigir na hora.",
      issue4Title: 'Tags de imagem sem atributo "src"',
      issue4Desc:
        "Tags <img> vazias ou sem endereço de imagem no HTML fazem a conversão falhar. Elas são removidas automaticamente sem afetar o restante do livro.",
      issue4After: "[tag removida]",
    },
    footer: {
      disclaimer:
        "Send to Kindle Fixer é uma ferramenta independente e de código aberto. Não possui vínculo, patrocínio ou endosso da Amazon.com, Inc. nem da marca Kindle.",
      githubLink: "Código no GitHub",
      amazonLink: "Abrir Amazon Send to Kindle",
    },
  },
  en: {
    nav: {
      brand: "Send to Kindle Fixer",
      tagline: "EPUB Repair Tool",
      sendToKindle: "Amazon Send to Kindle",
      github: "GitHub",
      toggleTheme: "Switch light / dark theme",
      themePaper: "Light",
      themeNight: "Dark",
      switchLang: "Mudar para Português do Brasil (PT-BR)",
    },
    hero: {
      badge: "EPUB Repair Tool • 100% in-browser",
      titlePrefix: "Flawless e-books on your ",
      titleHighlight: "Kindle",
      titleSuffix: "without encoding artifacts.",
      subtitle:
        "Instantly fix missing UTF-8 declarations, corrupted characters like â€œ, broken hyperlinks, and invalid metadata that cause Amazon to reject or scramble your EPUBs.",
      specimenLabel: "Before & after example",
      specimenBefore: "Before",
      specimenAfter: "After",
      specimenQuoteBroken: "â€œA room without books is like a body without a soul.â€",
      specimenQuoteFixed: "“A room without books is like a body without a soul.”",
      plateHeading: "Upload EPUBs",
      dropTitle: "Drop your .epub files here",
      dropSubtitle: "or click to choose from your device",
      dropActive: "Release files to start repairing",
      multipleHint: "Supports multiple .epub files at once",
      privacyBadge: "Runs entirely in your browser — files never leave your device",
      selectFilesBtn: "Select .epub files",
    },
    process: {
      title: "Processed files",
      processingAll: "Processing files...",
      processingItem: "Processing...",
      doneAll: "All files have been processed successfully.",
      downloadAll: "Download all (.zip)",
      clearAll: "Clear list",
      preparingZip: "Compressing .zip...",
      fixedTitle: "Fixed",
      repackedTitle: "Repacked (no errors)",
      errorTitle: "Processing error",
      fixesApplied: "fix(es) applied",
      noErrorsDetected:
        "No known issues were found. The EPUB was cleanly repacked and is ready to download.",
      sysError:
        "Could not read or rebuild this EPUB. The file might be corrupted or DRM-protected.",
      downloadSingle: "Download EPUB",
      removeFile: "Remove file",
      showDetails: "Show fix details",
      hideDetails: "Hide details",
      recheckTip:
        "Ready! Send the file through Amazon Send to Kindle.",
    },
    langModal: {
      title: "Select e-book language",
      close: "Close",
      desc: 'The file "{filename}" lacks a valid language tag or the current language ({lang}) is not supported by Kindle. Choose the right language:',
      commonLangs: "Common languages:",
      customLabel: "Or enter an RFC 5646 code (e.g. en, pt-BR, es, fr):",
      confirm: "Confirm and continue",
      fallback: "Use default (English - en)",
      langs: {
        en: "English (en)",
        "pt-BR": "Portuguese Brazil (pt-BR)",
        pt: "Portuguese (pt)",
        es: "Spanish (es)",
        fr: "French (fr)",
        de: "German (de)",
        it: "Italian (it)",
      },
    },
    fixes: {
      badge: "Diagnostics & repair",
      title: "What issues does this tool fix?",
      subtitle:
        "The most common causes behind Kindle rejections and broken text formatting.",
      issue1Title: "Missing UTF-8 declaration",
      issue1Desc:
        "When XML files omit explicit encoding headers, Amazon assumes ISO-8859-1 (Latin-1), producing garbled symbols like â€œ, Ã¡, and Ã©.",
      issue2Title: "Body ID hyperlink anchors (#bodyID)",
      issue2Desc:
        "When the table of contents links to a <body> tag with an ID anchor, Amazon's converter fails and rejects the e-book.",
      issue3Title: "Missing or unsupported language metadata",
      issue3Desc:
        "Amazon Send to Kindle requires a valid language tag in the OPF metadata. We detect missing or unsupported tags so you can set the proper RFC 5646 code.",
      issue4Title: 'Image tags missing "src"',
      issue4Desc:
        "Empty or broken <img> tags in the original HTML cause parser failures. They are removed automatically without affecting the rest of the book.",
      issue4After: "[tag removed]",
    },
    footer: {
      disclaimer:
        "Send to Kindle Fixer is an independent open-source utility. It is not affiliated with, sponsored, or endorsed by Amazon.com, Inc. or the Kindle brand.",
      githubLink: "View on GitHub",
      amazonLink: "Open Amazon Send to Kindle",
    },
  },
};

export function useI18n() {
  const t = (path, params = {}) => {
    const keys = path.split(".");
    let current = messages[currentLang.value] || messages.en;
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        let fallback = messages.en;
        for (const fKey of keys) {
          if (fallback && fallback[fKey] !== undefined) {
            fallback = fallback[fKey];
          } else {
            return path;
          }
        }
        current = fallback;
        break;
      }
    }

    if (typeof current === "string") {
      let str = current;
      for (const [pKey, pVal] of Object.entries(params)) {
        str = str.replaceAll(`{${pKey}}`, pVal);
      }
      return str;
    }
    return current;
  };

  const toggleLang = () => {
    currentLang.value = currentLang.value === "pt" ? "en" : "pt";
    localStorage.setItem("s2k_lang", currentLang.value);
  };

  const setLang = (lang) => {
    if (messages[lang]) {
      currentLang.value = lang;
      localStorage.setItem("s2k_lang", lang);
    }
  };

  return {
    currentLang,
    t,
    toggleLang,
    setLang,
  };
}
