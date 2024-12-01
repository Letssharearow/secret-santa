export function generateChristmasGiftTag(name: string) {
  // Define decorative characters
  const snowflake = "❄";
  const tree = "🎄";
  const star = "⭐";
  const border = "*";

  // Create the pattern
  const lineLength = name.length + 12; // Adjust length for aesthetics
  const topBottomBorder = border.repeat(lineLength);
  const snowflakeLine = `${snowflake.repeat(3)} ${star.repeat(2)} ${tree.repeat(
    2
  )} ${snowflake.repeat(3)}`;
  const emptyLine = `${border} ${" ".repeat(lineLength - 4)} ${border}`;
  const nameLine = `${border}   🎁 ${name} 🎁   ${border}`;

  // Combine the lines
  const tag = [
    topBottomBorder,
    snowflakeLine,
    emptyLine,
    nameLine,
    emptyLine,
    snowflakeLine,
    `${topBottomBorder}\n`.repeat(Math.random() * 10 + 3),
  ].join("\n");

  return tag;
}
