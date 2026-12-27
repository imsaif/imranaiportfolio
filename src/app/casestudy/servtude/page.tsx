import type { Metadata } from 'next';
import { Figure, Section } from '../cognition/sections';
import { DataTable, SourceNote, VentureHeader } from '../ventures';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';

export const metadata: Metadata = {
  title: 'Servtude: a social network for volunteers and NGOs | Imran Mohammed',
  description:
    'An online community I started in 2011 so volunteers and NGOs in Hyderabad could find each other, told from the archived site.',
};

const link = 'border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900';

/**
 * Servtude (2011 to 2013). Every figure comes from a Wayback Machine copy of
 * servtude.com; anything from memory is labelled as such. The screenshots are
 * captures of those copies taken on 27 December 2026. The archive kept no
 * theme or pictures, so the pages look plain. Members' personal names are
 * kept out: the home page capture is not used for that reason.
 */
export default function ServtudeCaseStudy() {
  return (
    <main className="bg-white pb-8 pt-28 md:pt-32">
      <VentureHeader
        eyebrow="Servtude · Hyderabad · 2011 to 2013"
        title="A social network to connect volunteers with NGOs."
        lead={
          <p>
            Servtude was an online community I started so that volunteers and NGOs could find each other and work
            together. I ran it as founder, designer, builder and community manager, with the NGO SAFA as partner. This
            account comes from copies of the site saved by the Internet Archive, and says where it relies on my memory
            instead.
          </p>
        }
        meta={[
          { label: 'Role', value: 'Founder, designer, builder' },
          { label: 'Partner', value: 'SAFA, Hyderabad' },
          { label: 'Timeline', value: 'Late 2011 to 2013' },
          { label: 'Members', value: '106 by March 2013' },
        ]}
      />

      <Section index="01" title="The problem">
        <p>
          NGOs told me they struggled to find people who could work for them without large pay. I wanted a platform
          where a volunteer could look through a list of NGOs and choose one to volunteer with: a bridge between the
          two.
        </p>
        <p>
          I was volunteering at SAFA, and SAFA became the partner NGO. Working with them taught me which NGOs actually
          needed volunteers, how volunteering works in practice and how to find volunteers.
        </p>
      </Section>

      <Figure
        src="/images/casestudy/servtude/signin-2012-04.png"
        alt="Servtude sign-in page with the logo and the line describing it as a social network connecting people to NGOs"
        width={740}
        height={462}
        narrow
        caption="The sign-in page, Wayback Machine copy of 12 April 2012. It calls Servtude the world's first social network to connect people to NGOs. That was the site's own claim, and I have not checked it."
      />

      <Section index="02" title="What I built">
        <p>
          Servtude ran as a members&rsquo; social network. People and NGOs had profiles, and the site had groups,
          events, a forum, an activity feed and member blog posts. I built it alone and maintained it. Volunteers who
          joined after launch worked with me on campaigns, social media and talking to other volunteers.
        </p>
        <p>
          The first navigation named its two sections NGOstude and Volintude. By September 2012 they were simply NGOs
          and Volunteers, which said what they were.
        </p>
      </Section>

      <Figure
        src="/images/casestudy/servtude/groups-2012-09.png"
        alt="The Servtude groups page listing ten groups, among them SAFA, AMMA Social Welfare Association, Planet 3 Protection Alliance and YouthForSeva"
        width={1020}
        height={1170}
        narrow
        caption="The groups page, copy of 13 September 2012: ten groups, most of them NGOs and student volunteer groups in Hyderabad. The archive did not save the theme or the group pictures."
      />

      <Section index="03" title="What the archive shows">
        <p>Each number is what one saved copy showed on its date. None is a lifetime total.</p>
        <DataTable
          head={['Measure', 'Number', 'Date of the copy']}
          rows={[
            ['Members', '106', 'Mar 3, 2013'],
            ['Groups', '5, then 10, then 9', 'Feb 2012, Sep 2012, Feb 2013'],
            ['Largest group', '10 members', 'Sep 13, 2012'],
            ['Member blog posts before spam began', '82 at most', 'Dec 2011 to Jun 2012'],
            ['Events listed on the home page', '2 (Mumbai, Hyderabad)', 'Feb 13, 2012'],
          ]}
        />
        <p>
          From memory, not the archive: two or three volunteers placed with SAFA and one with AMMA Social Welfare
          Association, a stand at an NGO exhibition, and growth by word of mouth. No donations went through the site,
          and they were never the aim.
        </p>
      </Section>

      <Section index="04" title="Why it ended">
        <p>
          Member blog posts peaked in February and April 2012, then fell to single digits a month. From late July,
          spam accounts selling jerseys and hats started posting, and I spent moderation time removing them.
        </p>
      </Section>

      <Figure
        src="/images/casestudy/servtude/blog-2012-09.png"
        alt="The top of the Servtude blog list, headed All Blog Posts (95), with a spam post about football jerseys first"
        width={1020}
        height={280}
        narrow
        caption="The blog list, copy of 13 September 2012. Nineteen of the twenty newest posts that day were spam."
      />

      <Section index="05" title="Winding it down">
        <p>
          I decided to wind Servtude down, mainly because I could not afford to keep it running. Spam had nothing to do
          with it. By 2013 the address carried a blog, and by December 2019 it showed only a web host error page.
        </p>
      </Section>

      <Section index="06" title="What I would do differently">
        <p>
          I would start with user research. In 2011 I had no design or product training, and Servtude was an idea I
          wanted to put online, with no strategy behind it. NGO founders told me the problem was real and I took their
          word for it without digging deeper.
        </p>
        <p>
          Today I would first study the problem itself: how many people are in that space, what they struggle with,
          and who tried this before and failed. And I would look beyond finding volunteers, starting with what a
          volunteer really cares about.
        </p>
      </Section>

      <SourceNote>
        <p>
          Figures come from Wayback Machine copies of servtude.com, opened on 25 and 27 December 2026, among them the{' '}
          <a
            className={link}
            href="https://web.archive.org/web/20120913063459/http://www.servtude.com/profiles/blog/list"
            target="_blank"
            rel="noopener noreferrer"
          >
            blog list of September 2012
          </a>{' '}
          and the{' '}
          <a
            className={link}
            href="https://web.archive.org/web/20111205022354/http://www.servtude.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            earliest saved home page
          </a>
          . Screenshots are captures of those copies. Members&rsquo; names are left out.
        </p>
        <p>
          Next in this story:{' '}
          <a className={link} href="/casestudy/blue-angels">
            Blue Angels
          </a>
          , a social enterprise I built with SAFA in 2014.
        </p>
      </SourceNote>

      <CaseStudyFooter />
    </main>
  );
}
