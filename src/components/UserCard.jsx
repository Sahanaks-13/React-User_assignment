export default function UserCard({ user, search, onClick }) {
  const highlight = (text) => {
  if (!search) return text;

  const lowerText = text.toLowerCase();
  const lowerSearch = search.toLowerCase();

  const index = lowerText.indexOf(lowerSearch);

  // If the search text is not found
  if (index === -1) return text;

  const before = text.slice(0, index);
  const match = text.slice(index, index + search.length);
  const after = text.slice(index + search.length);

  return `${before}<b>${match}</b>${after}`;
};

  return (
    <div
      className="card"
      onClick={onClick}
      dangerouslySetInnerHTML={{
        __html: `
          <p><strong>Name:</strong> ${highlight(user.name)}</p>
          <p><strong>Email:</strong> ${highlight(user.email)}</p>
        `,
      }}
    ></div>
  );
}

