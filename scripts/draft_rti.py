#!/usr/bin/env python3
"""
RTI Drafter India — Zero-dependency CLI helper.

Generate a plain-text or Markdown RTI Act, 2005 application / First Appeal
draft from a JSON configuration file.

Usage:
    python scripts/draft_rti.py examples/sample-civic-road-rti.json
    python scripts/draft_rti.py examples/sample-civic-road-rti.json -o draft.txt
    python scripts/draft_rti.py examples/sample-civic-road-rti.json --format md -o draft.md
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
from pathlib import Path

APPEAL_GROUNDS = {
    "no-reply": (
        "No reply or information was received from the PIO within the statutory "
        "30-day period prescribed under Section 7(1) of the RTI Act, 2005, "
        "amounting to a deemed refusal under Section 7(2)."
    ),
    "incomplete": (
        "The information supplied by the PIO is incomplete, misleading, or evasive "
        "and fails to address the specific records requested in my original RTI application."
    ),
    "wrong-exemption": (
        "The PIO has rejected the request by citing exemption clause(s) without "
        "demonstrating how the exemption applies or considering severability under Section 10(1)."
    ),
    "excess-fee": (
        "The PIO has demanded an unreasonable or excessive additional fee not consistent "
        "with the prescribed RTI (Regulation of Fee and Cost) Rules."
    ),
}


def format_date(iso_str: str | None) -> str:
    if not iso_str:
        return dt.date.today().strftime("%d %B %Y").lstrip("0")
    try:
        parsed = dt.date.fromisoformat(iso_str)
        return parsed.strftime("%d %B %Y").lstrip("0")
    except ValueError:
        return iso_str


def render_draft(data: dict, fmt: str = "txt") -> str:
    doc_type = data.get("type", "application")
    is_appeal = doc_type == "first-appeal"
    is_urgent = doc_type == "life-liberty"
    md = fmt == "md"

    if is_appeal:
        title = "FIRST APPEAL UNDER SECTION 19(1) OF THE RIGHT TO INFORMATION ACT, 2005"
    elif is_urgent:
        title = "URGENT RTI APPLICATION (LIFE OR LIBERTY) — PROVISO TO SECTION 7(1), RTI ACT, 2005"
    else:
        title = "APPLICATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005"

    lines: list[str] = [f"# {title}" if md else title, ""]
    lines.append(f"Date: {format_date(data.get('date'))}")
    lines.append("")
    lines.append("To,")
    lines.append(data.get("recipient_designation", "Public Information Officer (PIO)"))
    lines.append(data.get("department", "[Department / Public Authority Name]"))
    lines.append(data.get("recipient_address", "[Office Postal Address with PIN Code]"))
    lines.append("")

    subject = data.get(
        "subject", "Request for information under the Right to Information Act, 2005"
    )
    lines.append(f"**Subject:** {subject}" if md else f"Subject: {subject}")
    lines.append("")
    lines.append("Sir / Madam,")
    lines.append("")

    if is_appeal:
        orig_pio = data.get("original_pio", "[Original PIO Designation / Office]")
        orig_date = format_date(data.get("original_rti_date"))
        dispatch = data.get("original_dispatch_no", "").strip()
        dispatch_text = f" (Ref / Speed Post No.: {dispatch})" if dispatch else ""
        lines.append(
            f"I had filed an application under Section 6(1) of the Right to Information Act, 2005 "
            f"before {orig_pio} on {orig_date}{dispatch_text}."
        )
        lines.append("")
        ground_key = data.get("appeal_ground", "no-reply")
        lines.append(
            f"Ground for Appeal: {APPEAL_GROUNDS.get(ground_key, APPEAL_GROUNDS['no-reply'])}"
        )
        if data.get("context"):
            lines.extend(["", data["context"].strip()])
        lines.extend(["", "Relief / Prayer Sought:"])
    else:
        if is_urgent and data.get("urgency_reason"):
            lines.append(
                f"Urgency (48-Hour Proviso to Section 7(1)): {data['urgency_reason'].strip()}"
            )
            lines.append("")
        prefix = "I am a citizen of India and " if data.get("indian_citizen", True) else "I "
        lines.append(f"{prefix}request the following information under the Right to Information Act, 2005:")
        if data.get("context"):
            lines.extend(["", f"Context / Reference: {data['context'].strip()}"])

    lines.append("")
    questions = [q.strip() for q in data.get("questions", []) if q and q.strip()]
    if data.get("include_inspection") and not is_appeal:
        questions.append(
            "Permit me to inspect the relevant original records/files/work under Section 2(j)(i) "
            "of the RTI Act, 2005 on a mutually convenient date and time."
        )
    for idx, q in enumerate(questions, start=1):
        lines.append(f"{idx}. {q}")
    lines.append("")

    if is_appeal:
        lines.append(
            "I hereby state that the facts stated above are true to the best of my knowledge and belief."
        )
    else:
        delivery = data.get(
            "delivery_mode", "Certified photocopies sent by Speed Post / Registered Post"
        )
        lines.append(f"Preferred Form of Information: {delivery}.")
        lines.append("")

        if data.get("is_bpl"):
            bpl_no = data.get("bpl_card_no", "").strip()
            bpl_suffix = f" (Certificate/Card No.: {bpl_no})" if bpl_no else ""
            lines.append(
                f"Fee Exemption (BPL): I belong to the Below Poverty Line (BPL) category{bpl_suffix}. "
                "Under the proviso to Section 7(5) of the RTI Act, 2005, no application fee is payable."
            )
        else:
            fee_amt = data.get("fee_amount", 10)
            fee_mode = data.get("fee_mode", "IPO")
            fee_no = data.get("fee_instrument_no", "").strip()
            payable_to = data.get("fee_payable_to", "").strip()
            inst = f" bearing No. {fee_no}" if fee_no else ""
            payable = f' payable to "{payable_to}"' if payable_to else ""
            if fee_mode == "Online Portal":
                lines.append(
                    f"Application Fee: The prescribed fee of Rs. {fee_amt}/- is being paid online "
                    "through the RTI Portal (rtionline.gov.in)."
                )
            else:
                lines.append(
                    f"Application Fee: The prescribed RTI application fee of Rs. {fee_amt}/- "
                    f"is enclosed via {fee_mode}{inst}{payable}."
                )

        lines.append("")
        lines.append(
            "If the requested information (in whole or in part) is held by another public authority, "
            "kindly transfer the application under Section 6(3) of the RTI Act, 2005 within 5 days "
            "of receipt and inform me in writing."
        )
        lines.append("")
        deadline = "48 hours (proviso to Section 7(1))" if is_urgent else "30 days (Section 7(1))"
        lines.append(
            "Please provide the name and designation of the First Appellate Authority (FAA) along "
            f"with your reply under Section 7(8)(iii). Kindly furnish the information within {deadline}."
        )

    lines.extend(["", "Yours faithfully,", ""])
    lines.append(data.get("applicant_name", "[Applicant Full Name]"))
    lines.append(data.get("applicant_address", "[Postal Address with PIN Code]"))
    if data.get("applicant_phone"):
        lines.append(f"Mobile: {data['applicant_phone']}")
    if data.get("applicant_email"):
        lines.append(f"Email: {data['applicant_email']}")

    enclosures = data.get("enclosures", [])
    if enclosures:
        lines.extend(["", "Enclosures:"])
        for idx, enc in enumerate(enclosures, start=1):
            lines.append(f"{idx}. {enc}")

    return "\n".join(lines) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate an RTI Act, 2005 application or appeal draft from JSON."
    )
    parser.add_argument("input", type=Path, help="Path to JSON input file.")
    parser.add_argument("-o", "--output", type=Path, help="Write draft to this file.")
    parser.add_argument(
        "--format", choices=["txt", "md"], default="txt", help="Output format (default: txt)."
    )
    args = parser.parse_args()

    try:
        data = json.loads(args.input.read_text(encoding="utf-8"))
    except FileNotFoundError:
        print(f"Error: file not found: {args.input}", file=sys.stderr)
        return 1
    except json.JSONDecodeError as exc:
        print(f"Error: invalid JSON in {args.input}: {exc}", file=sys.stderr)
        return 1

    output = render_draft(data, fmt=args.format)
    if args.output:
        args.output.write_text(output, encoding="utf-8")
        print(f"Wrote RTI draft to {args.output}")
    else:
        print(output, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
