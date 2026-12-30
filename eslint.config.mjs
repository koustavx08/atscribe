import coreWebVitals from "eslint-config-next/core-web-vitals"

const config = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...coreWebVitals,
  {
    // React Compiler rules new in eslint-config-next 16; existing components predate them
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/purity": "warn",
    },
  },
]

export default config
