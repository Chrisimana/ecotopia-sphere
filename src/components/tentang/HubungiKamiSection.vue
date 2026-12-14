<template>
  <section class="bg-white py-16">
    <div class="container mx-auto px-4 text-center">
      <h2 class="text-3xl font-bold mb-4 text-background">Hubungi Kami</h2>
      <p class="text-lg text-primary max-w-2xl mx-auto mb-8">
        Punya pertanyaan, saran, atau ingin berkolaborasi? Hubungi pengelola EcoTopia Sphere melalui:
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">

        <!-- Email pengelola -->
        <a
            href="mailto:11241022@student.itk.ac.id"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-background text-white font-semibold hover:bg-primary transition duration-300 break-all"
        >
          <img :src="emailIcon" alt="" aria-hidden="true" class="w-5 h-5 flex-shrink-0">
          <span>Email: 11241022@student.itk.ac.id</span>
        </a>

        <!-- GitHub pengelola -->
        <a
            href="https://github.com/Chrisimana"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-background text-white font-semibold hover:bg-primary transition duration-300"
        >
          <img :src="githubIcon" alt="" aria-hidden="true" class="w-5 h-5 flex-shrink-0">
          <span>GitHub: Chrisimana</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import emailIcon from '../../assets/icons/footer/email.svg'
import githubIcon from '../../assets/icons/footer/github.svg'
</script>
