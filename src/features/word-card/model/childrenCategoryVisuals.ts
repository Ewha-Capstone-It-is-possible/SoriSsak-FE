export function resolveChildrenCategoryCardClassName(categoryId: string) {
  switch (categoryId) {
    case "family":
      return "bg-[#FDE7F4] border-[#FEBEE4]";
    case "food":
      return "bg-[#FFEDD4] border-[#FFCD97]";
    case "emotion":
      return "bg-[#FFF9C2] border-[#FFEA77]";
    case "activity":
      return "bg-[#DCFCE7] border-[#9DF5BA]";
    case "place":
      return "bg-[#DBEAFF] border-[#B4D8FB]";
    default:
      return "bg-[#F3E8FF] border-[#E4C5FF]";
  }
}
