import Image from 'next/image'
import { publications, personalInfo } from '@/lib/data'

export default function About() {
  return (
    <section className="bio" id="about">
      <div>
        <Image
          src="/aryan_image.jpeg"
          alt={personalInfo.name}
          width={96}
          height={96}
          className="rounded-full object-cover size-20"
        />
        <h2 className="section-title">About me</h2>
      </div>
      <div>
        <p>
          At <a href="#work">ValueLabs</a>, I build multi-agent systems for analyzing conversations
          and the data platforms behind them. Our internal search tool helped cut software licensing
          costs by 50%.
        </p>
        <p>
          At HyperVerge, I evaluated fraud detection models on more than a million real-world data
          points. My{' '}
          <a href={publications[0].doiUrl} target="_blank" rel="noopener noreferrer">
            published research ↗
          </a>{' '}
          explores how language models decide which retrieved passages are relevant.
        </p>
        <a href={personalInfo.calUrl} target="_blank" rel="noopener noreferrer">
          Book a 30-minute call ↗
        </a>
      </div>
    </section>
  )
}
