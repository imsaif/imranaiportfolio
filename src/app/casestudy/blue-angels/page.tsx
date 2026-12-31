import type { Metadata } from 'next';
import { Section } from '../cognition/sections';
import { DataTable, SourceNote, VentureHeader } from '../ventures';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';

export const metadata: Metadata = {
  title: 'Blue Angels: a social enterprise for domestic work | Imran Mohammed',
  description:
    'A 2014 social enterprise in Hyderabad, built with the NGO SAFA, that trained women from low income families as domestic workers and placed them in nearby homes.',
};

const link = 'border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900';

/**
 * Blue Angels (March to July 2014). Prices, the checklist, the training plan
 * and the sign-ups come from 2014 files; the survey size, team and outcome
 * figures are from Imran's memory and are labelled that way on the page.
 * No visuals yet: the 2014 brochure, site and flyers are in Imran's Drive.
 */
export default function BlueAngelsCaseStudy() {
  return (
    <main className="bg-white pb-8 pt-28 md:pt-32">
      <VentureHeader
        eyebrow="Blue Angels · Hyderabad · 2014"
        title="Training women as domestic workers, and placing them in homes nearby."
        lead={
          <p>
            I started Blue Angels in 2014 with the NGO SAFA to train women from low income families as professional
            domestic workers and place them in nearby homes. It made money, though never enough to grow
            without funding we did not have. I shut it down because of that, and cultural and operational problems I
            had not seen coming.
          </p>
        }
        meta={[
          { label: 'Role', value: 'Founder' },
          { label: 'Partner', value: 'SAFA, Hyderabad' },
          { label: 'Timeline', value: 'March to July 2014' },
          { label: 'Team', value: 'Two volunteers, an intern, a SAFA mentor' },
        ]}
      />

      <Section index="01" title="Where it started">
        <p>
          I was volunteering at SAFA while working as a contractor at Google, and SAFA&rsquo;s founder helped me set
          Blue Angels up as a side project. SAFA already ran income programmes for women and had the on-ground
          expertise; a mentor from SAFA helped us survey, train and place the women.
        </p>
      </Section>

      <Section index="02" title="The problem">
        <p>
          Two groups needed each other. Households found it hard to get help that was affordable, trained and
          organised. Women in marginalised communities were looking for income to support their families. We called the
          women Angels.
        </p>
      </Section>

      <Section index="03" title="Research: one printed checklist">
        <p>
          In April 2014 I printed a checklist of 45 household jobs, from mopping and laundry to cooking and child
          minding, and took it to about 80 households in Bhola Nagar Basti, Banjara Hills. The women answered and I
          ticked every job that applied.
        </p>
        <p>
          I was looking for the match between what the women could do and what a household needs. Cleaning and cooking
          came up most, so that is where we started. The ticked sheets were on paper and are gone, so the figure of 80
          is from memory.
        </p>
      </Section>

      <Section index="04" title="What we offered">
        <p>Domestic help and cooks were monthly plans by hours a day.</p>
        <DataTable
          head={['Service', '4 hours a day', '8 hours a day']}
          rows={[
            ['Domestic help', 'Rs 4,000 a month', 'Rs 7,000 a month'],
            ['Cook', 'Rs 5,500 a month', 'Rs 10,000 a month'],
          ]}
        />
        <p>
          Babysitting started at Rs 450 and after-party help was Rs 850 an hour. Households paid Rs 3,000 to register
          for a year, against the Rs 8,000 to 10,000 other agencies charged. The women paid nothing to join or train.
        </p>
      </Section>

      <Section index="05" title="Training the Angels">
        <p>Each Angel was to take 21 hours of training, then a two to five day internship in a home.</p>
        <DataTable
          head={['Module', 'Hours']}
          rows={[
            ['Communication', '5'],
            ['Grooming, cleanliness and hygiene', '4'],
            ['Practicals', '4'],
            ['House cleaning', '2'],
            ['Dish washing and kitchen', '2'],
            ['Clothes: washing, drying, sorting, ironing', '2'],
            ['Bathrooms', '2'],
          ]}
        />
        <p>
          In return, the plan for each Angel was a salary, medical insurance, protection against violence and
          harassment, and a replacement sent to the household whenever she was absent.
        </p>
      </Section>

      <Section index="06" title="Finding customers">
        <p>
          A website with prices and a sign-up form; Facebook posts from March to July, including a series where the
          Angels wrote their own strengths and challenges by hand; a flyer inside the morning newspaper with a free jute
          bag for signing up; and calls to people who had posted on classified sites looking for a maid.
        </p>
      </Section>

      <Section index="07" title="What happened">
        <p>
          We trained about 15 to 20 women and placed six in homes; our May 2014 register lists those six. About six
          households paid from the start and signed contracts. The website form has three sign-ups on file.
        </p>
      </Section>

      <Section index="08" title="Why I shut it down">
        <p>
          The women kept dropping out. For cultural reasons they were not allowed to work more than one or two
          kilometres from home. The operational work also
          took far more time than I had expected.
        </p>
        <p>
          Money was the other limit. Households paid and the business made money, but not enough to grow into new
          areas, and we were short of the funding that would have let us try.
        </p>
      </Section>

      <Section index="09" title="What I would do differently">
        <p>
          I would run it in several areas at once. We assumed we had to prove the model in one area first, and that
          backfired: trying it in five parts of Hyderabad would have given us the data to decide how to scale.
        </p>
        <p>
          And in a new area I would start by understanding the community&rsquo;s constraints first, instead of running
          into them later.
        </p>
      </Section>

      <SourceNote>
        <p>
          Prices, the checklist, the training plan, the register and the sign-ups come from the 2014 brochure, site,
          training deck and form responses. The survey size, the team and the outcome figures are from my memory. Names
          of the women and the households are left out.
        </p>
        <p>
          Before this:{' '}
          <a className={link} href="/casestudy/servtude">
            Servtude
          </a>
          , the volunteer network I started on my own in 2011.
        </p>
      </SourceNote>

      <CaseStudyFooter />
    </main>
  );
}
