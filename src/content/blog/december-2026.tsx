import Link from "next/link";
import type { Post } from "./posts";

const FORM_MANUAL =
  "https://www.incometax.gov.in/iec/foportal/newformpage/forms/form113-114-UM";
const CSR_FAQ = "https://coal.gov.in/sites/default/files/2024-04/FAQ_CSR.pdf";

const Section133Article = () => (
  <>
    <p>
      The tax deduction for donations still exists. Since 1 April 2026 it sits in
      Section 133 of the Income-tax Act, 2025, which replaced Section 80G of the 1961
      Act. For most registered NGOs you can still deduct half of what you give, within
      a limit, if you have opted for the old tax regime.
    </p>
    <p>
      The section number, the certificate and the paperwork have changed. Most NGOs and
      donors still say “80G”, so you will see both names for a while.
    </p>

    <h2>What changed, side by side</h2>
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-ink">
            <th className="py-3 pr-4 font-semibold text-ink">What</th>
            <th className="py-3 pr-4 font-semibold text-ink">Until 31 March 2026</th>
            <th className="py-3 font-semibold text-ink">From 1 April 2026</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          <tr>
            <td className="py-3 pr-4">Donor’s deduction</td>
            <td className="py-3 pr-4">Section 80G</td>
            <td className="py-3">Section 133</td>
          </tr>
          <tr>
            <td className="py-3 pr-4">NGO’s approval</td>
            <td className="py-3 pr-4">Section 80G(5)</td>
            <td className="py-3">Section 354</td>
          </tr>
          <tr>
            <td className="py-3 pr-4">NGO’s own registration</td>
            <td className="py-3 pr-4">Section 12A or 12AB</td>
            <td className="py-3">Section 332</td>
          </tr>
          <tr>
            <td className="py-3 pr-4">Donation statement filed by the NGO</td>
            <td className="py-3 pr-4">Form 10BD</td>
            <td className="py-3">Form 113</td>
          </tr>
          <tr>
            <td className="py-3 pr-4">Certificate you receive</td>
            <td className="py-3 pr-4">Form 10BE</td>
            <td className="py-3">Form 114</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Is an NGO’s old 80G approval still good?</h2>
    <p>
      Yes, until it expires. Approvals granted under the 1961 Act carry over, and the
      Income Tax Department’s own{" "}
      <a href={FORM_MANUAL} target="_blank" rel="noopener noreferrer">
        guide to Forms 113 and 114
      </a>{" "}
      provides for approval numbers issued under either Act. An NGO that quotes an 80G
      number is not out of date. Do ask when the approval expires.
    </p>

    <h2>Who can claim it</h2>
    <p>
      This is the point that catches people out. The new tax regime is the default, and
      the donation deduction is not available under it. You can claim only if you have
      opted for the old regime for that year.
    </p>
    <p>
      Opting out affects your whole return, not just this deduction. Compare your total
      tax under both regimes before you choose, or ask your chartered accountant.
      Companies paying the concessional 22 or 15 per cent rates cannot claim it either.
    </p>

    <h2>How much you can deduct</h2>
    <p>
      Some listed government funds, such as the Prime Minister’s National Relief Fund,
      allow a 100 per cent deduction. Donations to most approved NGOs allow 50 per cent,
      and the donation itself counts only up to 10 per cent of your adjusted gross total
      income.
    </p>
    <h3>Example one: inside the limit</h3>
    <p>
      You give ₹10,000 to an approved NGO and your adjusted gross total income is
      ₹12,00,000. The limit is ₹1,20,000, so all of the donation counts and you deduct
      half, ₹5,000. In the 30 per cent slab, that lowers your tax by ₹1,560 including
      cess.
    </p>
    <h3>Example two: over the limit</h3>
    <p>
      You give ₹1,00,000 and your adjusted gross total income is ₹6,00,000. Only ₹60,000
      of the donation counts, so you deduct ₹30,000.
    </p>

    <h2>What to do when you donate</h2>
    <ol>
      <li>
        <strong>Check the approval.</strong> Ask for the NGO’s PAN, its approval number
        and the expiry date.
      </li>
      <li>
        <strong>Do not pay in cash above ₹2,000.</strong> Go over that and you lose the
        deduction on the whole amount. UPI, bank transfer and cheque are all fine.
        Donated goods do not qualify.
      </li>
      <li>
        <strong>Give your identification.</strong> Send your full name, address and PAN,
        so the NGO can report the donation against you.
      </li>
      <li>
        <strong>Get the certificate.</strong> A thank-you receipt is not enough. You need
        Form 114. The NGO can issue it when you donate, using a number reserved on the
        tax portal, or after it files Form 113.
      </li>
      <li>
        <strong>Match it to your return.</strong> The name, PAN and amount should agree
        with what you enter.
      </li>
    </ol>
    <p>
      NGOs file Form 113 by 31 May after the tax year ends. For a donation made in
      December 2026, that means by 31 May 2027. If your certificate has not arrived by
      early June, ask for it.
    </p>

    <h2>If you donated before April 2026</h2>
    <p>
      Donations made up to 31 March 2026 stay under the 1961 Act. They belong to
      financial year 2025-26, with Section 80G and Form 10BE as before.
    </p>

    <h2>Giving to Nikhaar Foundation</h2>
    <p>
      Our 80G registration number is AAGCN8863PF20241 and our PAN is AAGCN8863P. You can
      pay by UPI or bank transfer on our <Link href="/support#donate">donate page</Link>,
      then email us your payment reference, name, address and PAN.
    </p>

    <h2>Sources</h2>
    <ul>
      <li>
        <a href={FORM_MANUAL} target="_blank" rel="noopener noreferrer">
          Income Tax Department: user manual for Forms 113 and 114
        </a>
      </li>
      <li>
        <a
          href="https://sociostory.org/knowledge/tax-deductions-for-donors"
          target="_blank"
          rel="noopener noreferrer"
        >
          SocioStory: tax deduction for donations under Section 133
        </a>
      </li>
      <li>
        <a
          href="https://ebizfiling.com/blog/section-133-of-the-income-tax-act/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ebizfiling: Section 133 of the Income-tax Act
        </a>
      </li>
    </ul>
    <p>
      This is general information, checked on 23 December 2026. It is not tax advice.
    </p>
  </>
);

const UnspentCsrArticle = () => (
  <>
    <p>
      If your company will not spend its full CSR obligation by 31 March 2027, what
      happens next depends on one question: does the money belong to an ongoing project?
      If it does, move it to an Unspent CSR Account within 30 days. If it does not, move
      it to a Schedule VII fund within six months.
    </p>
    <p>
      The rules below come from the Ministry of Corporate Affairs’{" "}
      <a href={CSR_FAQ} target="_blank" rel="noopener noreferrer">
        CSR FAQ, General Circular 14/2021
      </a>
      . A bill now before Parliament could change one of the deadlines, which is covered
      further down.
    </p>

    <h2>The two deadlines</h2>
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-ink">
            <th className="py-3 pr-4 font-semibold text-ink">Unspent money</th>
            <th className="py-3 pr-4 font-semibold text-ink">Where it goes</th>
            <th className="py-3 font-semibold text-ink">Deadline for FY 2026-27</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          <tr>
            <td className="py-3 pr-4">Belongs to an ongoing project</td>
            <td className="py-3 pr-4">
              The company’s Unspent CSR Account for that year, in a scheduled bank
            </td>
            <td className="py-3">30 April 2027</td>
          </tr>
          <tr>
            <td className="py-3 pr-4">Anything else</td>
            <td className="py-3 pr-4">A fund included in Schedule VII</td>
            <td className="py-3">30 September 2027</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The six months are for making the transfer, not for catching up. The FAQ is clear
      that a company cannot spend that money on other CSR activity in the meantime.
    </p>

    <h2>Paying an NGO is not the same as spending</h2>
    <p>
      This is easy to miss at year end. Sending money to an implementing agency in
      March does not count as CSR spending. It counts once the agency has used the whole
      amount.
    </p>
    <p>
      The board must satisfy itself that the money was used as approved, and the Chief
      Financial Officer, or whoever is responsible for financial management, has to
      certify it. So the question for a partner in January is not “can you accept this?”
      but “how much of this can you properly use by 31 March?”
    </p>

    <h2>What counts as an ongoing project</h2>
    <ul>
      <li>It runs across more than one financial year.</li>
      <li>
        It finishes within three financial years, not counting the year it starts. That
        limit cannot be extended.
      </li>
      <li>
        It has started within the financial year. That means a work order has been issued
        or a contract awarded.
      </li>
    </ul>
    <p>
      A project first approved for one year can become ongoing if the board extends it with
      a reasonable justification. A plan with no work order does not qualify, however good
      the plan is.
    </p>

    <h2>A plan for January to March</h2>
    <ol>
      <li>
        <strong>First half of January: find the real gap.</strong> Ask each partner what
        they have used, not what they have received.
      </li>
      <li>
        <strong>Second half of January: sort the money.</strong> Mark each amount as spent,
        ongoing, or neither.
      </li>
      <li>
        <strong>February: take decisions to the board.</strong> Approve any extension with
        its justification, a timeline and a year-by-year budget.
      </li>
      <li>
        <strong>Before 31 March: issue the work orders.</strong> Without one, a project has
        not started.
      </li>
      <li>
        <strong>End of March: collect utilisation statements.</strong> Your finance head
        needs them to certify the spending.
      </li>
      <li>
        <strong>By 30 April: fund the Unspent CSR Account.</strong> You need one account per
        financial year, not one per project.
      </li>
    </ol>

    <h2>What will not fix a shortfall</h2>
    <ul>
      <li>
        <strong>A corpus donation.</strong> Contributions to any organisation’s corpus have
        not counted as CSR since 22 January 2021.
      </li>
      <li>
        <strong>Loading it on overheads.</strong> Administrative overheads are capped at
        five per cent of the year’s CSR spending.
      </li>
      <li>
        <strong>Using the account for something else.</strong> Money in the Unspent CSR
        Account can only meet the costs of ongoing projects.
      </li>
    </ul>

    <h2>If you have spent too much</h2>
    <p>
      Excess spending can be set off against your obligation for the next three financial
      years, subject to rule 7(3) of the CSR Rules. Whatever is left after that lapses.
    </p>

    <h2>The penalty for missing a transfer</h2>
    <p>
      The company can be charged twice the amount it should have transferred or ₹1 crore,
      whichever is less. Each officer in default can be charged one-tenth of that amount or
      ₹2 lakh, whichever is less. Paying the penalty does not cancel the transfer. You
      still have to make it.
    </p>

    <h2>What the 2026 bill could change</h2>
    <p>
      The Corporate Laws (Amendment) Bill, 2026 proposes giving companies 90 days instead of
      30 to move ongoing project money. It was listed for the Lok Sabha in the winter session
      that opened on 21 December 2026.
    </p>
    <p>
      It also proposed raising the net profit trigger for CSR from ₹5 crore to ₹10 crore.
      Press reports say the parliamentary committee recommended keeping ₹5 crore. When we
      checked on 23 December 2026 we found no report that the bill had passed, so plan for 30
      days and check again before March.
    </p>

    <h2>Looking for a project in Delhi?</h2>
    <p>
      Nikhaar Foundation is CSR-1 registered (CSR00107287) and works on water, children’s
      education and welfare, and clean air. Tell us your budget and timeline through our{" "}
      <Link href="/csr">CSR partnerships page</Link>, and ask us the question above: how much
      could we properly use by 31 March?
    </p>

    <h2>Sources</h2>
    <ul>
      <li>
        <a href={CSR_FAQ} target="_blank" rel="noopener noreferrer">
          Ministry of Corporate Affairs: CSR FAQ, General Circular 14/2021 (PDF)
        </a>
      </li>
      <li>
        <a
          href="https://rfkn.legal/blog/corporate-laws-amendment-bill-csr-obligations-diluted/"
          target="_blank"
          rel="noopener noreferrer"
        >
          RFKN Legal: what the 2026 bill proposes for CSR
        </a>
      </li>
      <li>
        <a
          href="https://www.business-standard.com/companies/news/govt-to-take-up-corporate-laws-amendment-bill-during-the-winter-session-126121801046_1.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Business Standard: the bill in the winter session
        </a>
      </li>
    </ul>
    <p>This is general information, not legal advice. Confirm your position with your Company Secretary.</p>
  </>
);

export const decemberPosts: Post[] = [
  {
    slug: "section-133-replaces-80g-donation-tax-deduction-2026",
    title: "Section 80G is now Section 133: how donation tax deductions work in 2026-27",
    description:
      "Section 133 of the Income-tax Act, 2025 replaced Section 80G on 1 April 2026. Who can claim the donation deduction, how much, the ₹2,000 cash limit, and why you now need Form 114 instead of Form 10BE.",
    excerpt:
      "The deduction survived the new Income-tax Act, but the section, the certificate and the paperwork changed. Here is what donors need to do now.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readingTime: "5 min read",
    category: "Donor guide",
    keywords: [
      "Section 133 Income Tax Act 2025",
      "80G new section number",
      "Section 80G replaced by Section 133",
      "Form 114 donation certificate",
      "Form 10BE replaced",
      "80G deduction new tax regime",
      "donation tax deduction 2026-27",
    ],
    keyTakeaways: [
      "Section 133 of the Income-tax Act, 2025 replaced Section 80G for donations made from 1 April 2026.",
      "You can claim only if you have opted for the old tax regime.",
      "Most approved NGOs allow a 50 per cent deduction, on donations up to 10 per cent of your adjusted gross total income.",
      "Cash above ₹2,000 gets no deduction at all.",
      "The certificate you need is now Form 114, not Form 10BE.",
    ],
    faqs: [
      {
        q: "What is the new section for 80G?",
        a: "Section 133 of the Income-tax Act, 2025. It applies to donations made from 1 April 2026. Donations made up to 31 March 2026 stay under Section 80G of the 1961 Act.",
      },
      {
        q: "Can I claim a donation deduction under the new tax regime?",
        a: "No. The deduction is not available under the default new regime. You need to opt for the old regime for that year.",
      },
      {
        q: "Is an 80G certificate issued to an NGO before April 2026 still valid?",
        a: "Yes, until its expiry date. Approvals granted under the 1961 Act carry over to the new Act.",
      },
      {
        q: "What replaced Form 10BE?",
        a: "Form 114. It is the donation certificate you receive from the NGO for donations made from 1 April 2026. The NGO reports donations in Form 113, which replaced Form 10BD.",
      },
      {
        q: "Can I claim a deduction for a cash donation?",
        a: "Only if it is ₹2,000 or less. Above that, none of the cash donation is deductible.",
      },
    ],
    body: <Section133Article />,
  },
  {
    slug: "unspent-csr-funds-31-march-deadline-guide",
    title: "Unspent CSR funds: what to do before 31 March 2027",
    description:
      "What Indian companies must do with unspent CSR money for FY 2026-27: the 30 April and 30 September 2027 deadlines, what counts as an ongoing project, why paying an NGO is not yet spending, and the penalties.",
    excerpt:
      "Two deadlines, one question that decides between them, and the year-end mistake that catches companies out: paying an NGO is not the same as spending.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    readingTime: "5 min read",
    category: "CSR partnerships",
    keywords: [
      "unspent CSR funds",
      "Unspent CSR Account 30 days",
      "CSR year end 31 March 2027",
      "ongoing project CSR",
      "Section 135(6) unspent CSR",
      "CSR unspent amount penalty",
      "Corporate Laws Amendment Bill 2026 CSR",
    ],
    keyTakeaways: [
      "Unspent money for an ongoing project goes to an Unspent CSR Account by 30 April 2027.",
      "All other unspent CSR money goes to a Schedule VII fund by 30 September 2027.",
      "Paying an implementing agency counts as spending only once the agency has used the whole amount.",
      "A project counts as started only when a work order is issued or a contract is awarded.",
      "A bill before Parliament would extend the 30 days to 90. Check its status before March.",
    ],
    faqs: [
      {
        q: "What is the deadline to transfer unspent CSR money?",
        a: "For ongoing projects, within 30 days of the end of the financial year, to an Unspent CSR Account. For anything else, within six months, to a fund included in Schedule VII. For FY 2026-27 those dates are 30 April 2027 and 30 September 2027.",
      },
      {
        q: "Does paying an NGO count as CSR spending?",
        a: "Not by itself. The Ministry of Corporate Affairs says disbursing funds to an implementing agency does not amount to spending unless the agency utilises the whole amount.",
      },
      {
        q: "Can a one-year CSR project become an ongoing project?",
        a: "Yes. The board can extend it beyond one year based on reasonable justification. The total time cannot exceed three financial years, not counting the year it started.",
      },
      {
        q: "Do we need a separate Unspent CSR Account for each project?",
        a: "No. You need one account for each financial year, which can cover all of that year’s ongoing projects.",
      },
      {
        q: "Can unspent CSR money be donated to an NGO’s corpus?",
        a: "No. Corpus contributions have not been admissible as CSR expenditure since 22 January 2021.",
      },
    ],
    body: <UnspentCsrArticle />,
  },
];
