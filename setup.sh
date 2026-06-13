#!/bin/bash
rm -f package.json
npx -y create-next-app@latest portfolio-aayesha --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
shopt -s dotglob
mv portfolio-aayesha/* .
rm -rf portfolio-aayesha
npm install framer-motion gsap @studio-freight/react-lenis three @react-three/fiber @react-three/drei lucide-react next-themes
