const parseNominal = (nominal: number) => {
  if (!nominal) return "Rp. 0";
  return nominal
    .toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
    })
    .split(",")[0];
};

const diffDays = (date: Date) => {
  const utc = new Date()
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .split("/");
  const localTime = `${utc[2]}-${utc[0]}-${utc[1]}`;
  const diff = new Date(date).getTime() - new Date(localTime).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

const parseToDueDate = (dueDate: Date) => {
  const days = diffDays(dueDate);

  if (days < 0) {
    return "Terlewat";
  } else if (days === 0) {
    return "Hari ini";
  } else {
    if (days == 1) return "Besok";
    else if (days == 2) return "Lusa";
    else if (days > 2 && days < 7) {
      return days + " hari lagi";
    } else {
      if (days < 30) return Math.floor(days / 7) + " minggu lagi";
      else {
        if (days < 365) return Math.floor(days / 30) + " bulan lagi";
        else return Math.floor(days / 365) + " tahun lagi";
      }
    }
  }
};

const parseToToday = (days: number) => {
  if (days == 0) return "Hari ini";
  else {
    if (days == 1) return "Kemarin";
    else if (days == 2) return "Kemarin lusa";
    else if (days < 7) {
      return days + " hari yang lalu";
    } else {
      if (days < 30) return Math.floor(days / 7) + " minggu yang lalu";
      else {
        if (days < 365) return Math.floor(days / 30) + " bulan yang lalu";
        else return Math.floor(days / 365) + " tahun yang lalu";
      }
    }
  }
};

const parseIntervalDate = (interval: number) => {
  if (!interval) return "terlewat";
  const diff = interval * 24 * 60 * 60 * 1000;
  const utc = new Date()
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .split("/");
  const localTime = `${utc[2]}-${utc[0]}-${utc[1]}`;
  const date = new Date(new Date(localTime).getTime() - diff)
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .split("/");
  return `${date[2]}-${date[0]}-${date[1]}`;
};

const parseToDateString = (date: Date) => {
  const utc = new Date(date)
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .split("/");
  return `${utc[2]}-${utc[0]}-${utc[1]}`;
};

const parseToDateDetail = (date: Date) => {
  const utc = new Date(date)
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Jakarta",
    })
    .split("/");
  const month = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  return `${utc[1]} ${month[parseInt(utc[0]) - 1]} ${utc[2]}`;
};

export {
  parseNominal,
  diffDays,
  parseToDueDate,
  parseToToday,
  parseIntervalDate,
  parseToDateString,
  parseToDateDetail,
};
