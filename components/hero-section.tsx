"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Package } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90">
      {/* Motifs décoratifs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-white blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            Vos produits alimentaires{" "}
            <span className="inline-block bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">
              essentiels
            </span>
          </h1>
          <p className="mb-10 text-pretty text-lg leading-relaxed text-white/95 md:text-xl">
            Découvrez notre sélection de produits de qualité : eau, riz, huile, sucre et bien plus. Commandez en ligne
            et recevez rapidement à domicile.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group w-full gap-2 bg-white text-primary shadow-xl hover:bg-white/90 sm:w-auto"
            >
              Découvrir les produits
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full border-2 border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/60 sm:w-auto"
            >
              Voir les promotions
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
